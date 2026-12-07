import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation, useQuery, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { ArrowUpRight, BookOpen, Plus, Pencil, Trash2, X, FileText, Upload, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAccount } from '@/components/account-provider';
import { supabase } from '@/integrations/supabase/client';
import { articlesQuery, validArticleUrl } from '@/lib/articles';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { filterArticlesByLevel, isSchoolLevel, schoolLevelLabel, schoolLevels, type SchoolLevelFilter } from '@/lib/article-levels';
import { ARTICLE_PDF_BUCKET, validateArticlePdf } from '@/lib/article-pdfs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ArticleImage } from '@/components/article-image';
import { ARTICLE_IMAGE_BUCKET, articleImageExtension, validateArticleImage } from '@/lib/article-images';

export const Route = createFileRoute('/articles')({
  loader: ({ context }) => context.queryClient.ensureQueryData(articlesQuery),
  head: () => ({ meta: [
    { title: 'Articles | Physics Pointe' },
    { name: 'description', content: 'Explore articles for elementary, middle, and high school readers, from ballet to science and beyond.' },
    { property: 'og:title', content: 'Articles | Physics Pointe' },
    { property: 'og:description', content: 'Explore articles for elementary, middle, and high school readers, from ballet to science and beyond.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Articles,
});

function Articles() {
  const { data: articles } = useSuspenseQuery(articlesQuery);
  const { user } = useAccount();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [schoolLevel, setSchoolLevel] = useState('');
  const [source, setSource] = useState<'link' | 'pdf'>('link');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [existingPdf, setExistingPdf] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);
  const [clearImage, setClearImage] = useState(false);
  const [reader, setReader] = useState<{ title: string; path: string } | null>(null);
  const pdfRead = useQuery({ queryKey: ['article-pdf-reader', reader?.path, user?.id], enabled: Boolean(reader), staleTime: 0, gcTime: 0, queryFn: async () => {
    if (!reader) throw new Error('No PDF selected.');
    const { data, error } = await supabase.storage.from(ARTICLE_PDF_BUCKET).createSignedUrl(reader.path, 300);
    if (error) throw error;
    return data.signedUrl;
  } });
  const [levelFilter, setLevelFilter] = useState<SchoolLevelFilter>('all');
  const visibleArticles = filterArticlesByLevel(articles, levelFilter);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const access = useQuery({ queryKey: ['editor-access', user?.id], enabled: Boolean(user), queryFn: async () => {
    const { data, error } = await supabase.rpc('has_role', { _user_id: user?.id ?? '', _role: 'admin' });
    if (error) throw error;
    return data;
  } });
  const profile = useQuery({ queryKey: ['profile', user?.id], enabled: Boolean(user), queryFn: async () => {
    const { data, error } = await supabase.from('profiles').select('display_name,avatar_url').eq('id', user?.id ?? '').single();
    if (error) throw error;
    return data;
  } });
  const isOwner = access.data === true;
  const queue = useQuery({ queryKey: ['article-queue', user?.id, isOwner], enabled: Boolean(user) && access.isSuccess, queryFn: async () => {
    let q = supabase.from('article_links').select('id,title,url,description,school_level,status,created_at,pdf_path,pdf_name,image_path').neq('status', 'approved').order('created_at', { ascending: false });
    if (!isOwner) q = q.eq('submitted_by', user?.id ?? '');
    const { data, error } = await q;
    if (error) throw error;
    return data;
  } });
  const review = useMutation({ mutationFn: async ({ id, status }: { id: string; status: 'approved' | 'rejected' }) => {
    const { error } = await supabase.from('article_links').update({ status }).eq('id', id);
    if (error) throw error;
  }, onSuccess: async (_d, v) => { await queryClient.invalidateQueries({ queryKey: ['articles'] }); await queryClient.invalidateQueries({ queryKey: ['article-queue'] }); setNotice(v.status === 'approved' ? 'Article approved and published.' : 'Article rejected.'); }, onError: () => setError('Could not update this submission.') });
  const save = useMutation({ mutationFn: async () => {
    if (!user) throw new Error('Sign in to submit an article.');
    if (!isSchoolLevel(schoolLevel)) throw new Error('Choose a school level.');
    const values = { title: title.trim(), url: url.trim(), description: description.trim(), school_level: schoolLevel };
    let path: string | null = null;
    let uploadedImage: string | null = null;
    let imagePath = clearImage ? null : existingImage;
    if (imageFile) {
      const validation = await validateArticleImage(imageFile);
      if (validation) throw new Error(validation);
    }
    if (!editing && source === 'pdf') {
      if (!pdfFile) throw new Error('Choose a PDF file.');
      const validation = await validateArticlePdf(pdfFile);
      if (validation) throw new Error(validation);
      path = `${user.id}/${crypto.randomUUID()}.pdf`;
      const { error } = await supabase.storage.from(ARTICLE_PDF_BUCKET).upload(path, pdfFile, { contentType: 'application/pdf', upsert: false });
      if (error) throw new Error('PDF upload failed. Please try again.');
    }
    if (imageFile) {
      const extension = articleImageExtension(imageFile.type);
      if (!extension) throw new Error('Choose a JPG, PNG, or WebP picture.');
      uploadedImage = `${user.id}/${crypto.randomUUID()}.${extension}`;
      const { error } = await supabase.storage.from(ARTICLE_IMAGE_BUCKET).upload(uploadedImage, imageFile, { contentType: imageFile.type, upsert: false });
      if (error) {
        if (path) await supabase.storage.from(ARTICLE_PDF_BUCKET).remove([path]);
        throw new Error('Picture upload failed. Please try again.');
      }
      imagePath = uploadedImage;
    }
    const result = editing ? await supabase.from('article_links').update({ ...values, image_path: imagePath }).eq('id', editing) : await supabase.from('article_links').insert({ ...values, image_path: imagePath, url: path ? `https://article.invalid/${path}` : values.url, pdf_path: path, pdf_name: path && pdfFile ? pdfFile.name.slice(0, 255) : null, submitted_by: user.id, status: isOwner ? 'approved' : 'pending' });
    if (result.error) {
      if (path) await supabase.storage.from(ARTICLE_PDF_BUCKET).remove([path]);
      if (uploadedImage) await supabase.storage.from(ARTICLE_IMAGE_BUCKET).remove([uploadedImage]);
      throw new Error('Could not save this article. Please try again.');
    }
    if (existingImage && existingImage !== imagePath) await supabase.storage.from(ARTICLE_IMAGE_BUCKET).remove([existingImage]);
  }, onSuccess: async () => { await queryClient.invalidateQueries({ queryKey: ['articles'] }); await queryClient.invalidateQueries({ queryKey: ['article-queue'] }); setLevelFilter(isSchoolLevel(schoolLevel) ? schoolLevel : 'all'); setOpen(false); setPdfFile(null); setImageFile(null); setNotice(isOwner || editing ? 'Article saved.' : 'Thanks! Your article was submitted and will appear once it is approved.'); }, onError: (e) => setError(e.message) });
  const remove = useMutation({ mutationFn: async ({ id, path, imagePath }: { id: string; path: string | null; imagePath: string | null }) => {
    const { error } = await supabase.from('article_links').delete().eq('id', id);
    if (error) throw error;
    if (path) await supabase.storage.from(ARTICLE_PDF_BUCKET).remove([path]);
    if (imagePath) await supabase.storage.from(ARTICLE_IMAGE_BUCKET).remove([imagePath]);
  }, onSuccess: async () => { await queryClient.invalidateQueries({ queryKey: ['articles'] }); await queryClient.invalidateQueries({ queryKey: ['article-queue'] }); setNotice('Article removed.'); }, onError: () => setError('Could not remove this article. Please try again.') });
  const saveProfile = useMutation({ mutationFn: async () => {
    if (!user) return;
    if (avatarUrl && !validArticleUrl(avatarUrl)) throw new Error('Enter a valid photo link.');
    const { error } = await supabase.from('profiles').update({ display_name: displayName.trim(), avatar_url: avatarUrl.trim() }).eq('id', user.id);
    if (error) throw error;
  }, onSuccess: async () => { await queryClient.invalidateQueries({ queryKey: ['profile'] }); setProfileOpen(false); setNotice('Profile saved.'); }, onError: () => setError('Could not save your profile. Check your photo link and try again.') });
  function submit(event: FormEvent) {
    event.preventDefault(); setError('');
    if (source === 'link' && !validArticleUrl(url.trim())) { setError('Enter a complete article link starting with https:// or http://.'); return; }
    if (source === 'pdf' && !editing && !pdfFile) { setError('Choose a PDF file.'); return; }
    if (!isSchoolLevel(schoolLevel)) { setError('Choose Elementary School, Middle School, or High School.'); return; }
    save.mutate();
  }
  return <main className="mx-auto min-h-[75vh] max-w-5xl px-6 py-12 lg:py-20">
    <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
      <div><p className="mb-3 text-sm text-muted-foreground">Physics Pointe / Reading room</p><h1 className="font-serif text-4xl font-semibold text-ink sm:text-5xl">Articles</h1></div>
      <div className="flex flex-wrap gap-2">
        {user && <Button variant="outline" onClick={() => { setDisplayName(profile.data?.display_name ?? ''); setAvatarUrl(profile.data?.avatar_url ?? ''); setProfileOpen(!profileOpen); }}>{profile.data?.display_name || 'My profile'}</Button>}
        {user && access.isSuccess && <Button onClick={() => { setEditing(null); setTitle(''); setUrl(''); setDescription(''); setSchoolLevel(''); setSource('link'); setPdfFile(null); setExistingPdf(null); setImageFile(null); setExistingImage(null); setClearImage(false); setError(''); setOpen(true); }}><Plus />{isOwner ? 'Add article' : 'Submit article'}</Button>}
      </div>
    </div>
    {notice && <p role="status" className="mt-5 text-sm text-muted-foreground">{notice}</p>}
    {error && <p role="alert" className="mt-5 text-sm text-destructive">{error}</p>}
    {profileOpen && user && <form onSubmit={(e) => { e.preventDefault(); setError(''); saveProfile.mutate(); }} className="my-8 max-w-xl space-y-4 border-b border-border pb-8">
      <h2 className="font-serif text-2xl">My profile</h2>
      <label className="block space-y-2 text-sm">Display name<Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} maxLength={100} /></label>
      <label className="block space-y-2 text-sm">Photo link (optional)<Input type="url" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} /></label>
      <Button disabled={saveProfile.isPending} type="submit">Save profile</Button>
    </form>}
    {open && user && <form onSubmit={submit} className="my-8 max-w-2xl space-y-5 border-b border-border pb-8">
      <div className="flex items-center justify-between"><h2 className="font-serif text-2xl">{editing ? 'Edit article' : isOwner ? 'Add article' : 'Submit an article for review'}</h2><Button type="button" variant="ghost" size="icon" aria-label="Close article form" onClick={() => setOpen(false)}><X /></Button></div>
      <label className="block space-y-2 text-sm">Article title<Input required value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} /></label>
      {!editing && <Tabs value={source} onValueChange={(value) => { if (value === 'link' || value === 'pdf') { setSource(value); setError(''); } }}><TabsList aria-label="Article source"><TabsTrigger value="link"><ArrowUpRight className="mr-2 h-4 w-4" />Link</TabsTrigger><TabsTrigger value="pdf"><Upload className="mr-2 h-4 w-4" />Upload PDF</TabsTrigger></TabsList></Tabs>}
      {source === 'link' ? <label className="block space-y-2 text-sm">Article link<Input required type="url" placeholder="https://" value={url} onChange={(e) => setUrl(e.target.value)} /></label> : editing ? <p className="flex items-center gap-2 text-sm text-muted-foreground"><FileText className="h-4 w-4" />{existingPdf}</p> : <label className="block space-y-2 text-sm">PDF file (up to 10 MB)<Input type="file" accept=".pdf,application/pdf" required onChange={(e) => { setPdfFile(e.target.files?.[0] ?? null); setError(''); }} /></label>}
      <label className="block space-y-2 text-sm">Short description (optional)<Input value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} /></label>
      <div className="space-y-3">
        <label className="block space-y-2 text-sm">Article picture (optional, up to 5 MB)<Input key={`${editing}-${clearImage}`} type="file" accept="image/jpeg,image/png,image/webp" onChange={async (e) => {
          const file = e.target.files?.[0] ?? null;
          if (file) { const validation = await validateArticleImage(file); if (validation) { setError(validation); e.target.value = ''; return; } }
          setImageFile(file); setClearImage(false); setError('');
        }} /></label>
        {(imageFile || (existingImage && !clearImage)) && <div className="max-w-xs overflow-hidden rounded-md border border-border"><ArticleImage path={clearImage ? null : existingImage} file={imageFile} title={title || 'Article picture'} /></div>}
        {(imageFile || (existingImage && !clearImage)) && <Button type="button" variant="outline" size="sm" onClick={() => { setImageFile(null); setClearImage(true); }}><X />Remove picture</Button>}
      </div>
      <div className="space-y-2 text-sm"><label htmlFor="school-level">School level</label><Select value={schoolLevel} onValueChange={setSchoolLevel} required><SelectTrigger id="school-level"><SelectValue placeholder="Choose a school level" /></SelectTrigger><SelectContent>{schoolLevels.map((level) => <SelectItem key={level.value} value={level.value}>{level.label}</SelectItem>)}</SelectContent></Select></div>
      <Button disabled={save.isPending} type="submit">{save.isPending ? 'Saving…' : 'Save article'}</Button>
    </form>}
    {user && (queue.data?.length ?? 0) > 0 && <section className="my-8 border-b border-border pb-8">
      <h2 className="font-serif text-2xl">{isOwner ? 'Waiting for your review' : 'Your submissions'}</h2>
      <div className="mt-4 divide-y divide-border">{queue.data?.map((a) => <div key={a.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
        {a.image_path && <div className="w-24 shrink-0 overflow-hidden rounded-md"><ArticleImage path={a.image_path} title={a.title} /></div>}
        <div className="min-w-0 flex-1">{a.pdf_path ? <Button variant="link" className="h-auto whitespace-normal p-0 text-left" onClick={() => { if (a.pdf_path) setReader({ title: a.title, path: a.pdf_path }); }}><FileText />{a.title}</Button> : <a href={a.url} target="_blank" rel="noopener noreferrer" className="break-words font-medium text-ink underline-offset-4 hover:underline">{a.title}</a>}
          <p className="mt-1 break-all text-xs text-muted-foreground">{a.pdf_name ?? a.url} · {schoolLevelLabel(a.school_level)}</p>
          {a.description && <p className="mt-2 text-sm text-muted-foreground">{a.description}</p>}</div>
        {isOwner && a.status === 'pending' ? <div className="flex gap-2"><Button size="sm" disabled={review.isPending} onClick={() => review.mutate({ id: a.id, status: 'approved' })}>Approve</Button><Button size="sm" variant="outline" disabled={review.isPending} onClick={() => review.mutate({ id: a.id, status: 'rejected' })}>Reject</Button></div>
          : <span className="rounded-sm bg-muted px-2 py-1 text-xs">{a.status === 'pending' ? 'Awaiting approval' : 'Not approved'}</span>}
      </div>)}</div>
    </section>}
    <Tabs value={levelFilter} onValueChange={(value) => { if (value === 'all' || isSchoolLevel(value)) setLevelFilter(value); }} className="mt-8">
      <TabsList aria-label="Article school level" className="grid h-auto w-full grid-cols-2 gap-1 sm:inline-flex sm:w-auto"><TabsTrigger value="all">All Levels</TabsTrigger>{schoolLevels.map((level) => <TabsTrigger key={level.value} value={level.value}>{level.label}</TabsTrigger>)}</TabsList>
      <TabsContent value={levelFilter}>
    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {visibleArticles.map((article) => <article key={article.id} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground">
        {article.pdf_path ? <Button variant="ghost" className="h-auto w-full rounded-none p-0" aria-label={`Read ${article.title}`} onClick={() => { if (article.pdf_path) setReader({ title: article.title, path: article.pdf_path }); }}><ArticleImage path={article.image_path} title={article.title} /></Button> : <a href={article.url} target="_blank" rel="noopener noreferrer" aria-label={`Read ${article.title}`}><ArticleImage path={article.image_path} title={article.title} /></a>}
        <div className="group min-w-0 flex-1 p-5">
          <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground"><span>{article.pdf_path ? 'PDF article' : new URL(article.url).hostname}</span><span className="rounded-sm bg-muted px-2 py-1 font-medium text-foreground">{schoolLevelLabel(article.school_level)}</span></div>
          {article.pdf_path ? <Button variant="link" className="h-auto w-full justify-start whitespace-normal p-0 text-left font-serif text-2xl text-ink" onClick={() => { if (article.pdf_path) setReader({ title: article.title, path: article.pdf_path }); }}><FileText className="shrink-0" /><span className="min-w-0 break-words">{article.title}</span></Button> : <a href={article.url} target="_blank" rel="noopener noreferrer">
          <h2 className="flex items-start gap-3 font-serif text-2xl text-ink group-hover:text-muted-foreground"><span className="min-w-0 break-words">{article.title}</span><ArrowUpRight className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" /></h2>
          </a>}
          {article.description && <p className="mt-3 break-words text-sm leading-relaxed text-muted-foreground">{article.description}</p>}
        </div>
        {access.data && <div className="flex justify-end gap-1 border-t border-border px-3 py-2"><Button size="icon" variant="ghost" aria-label={`Edit ${article.title}`} title="Edit article" onClick={() => { setEditing(article.id); setTitle(article.title); setUrl(article.url); setDescription(article.description); setSchoolLevel(article.school_level ?? ''); setSource(article.pdf_path ? 'pdf' : 'link'); setExistingPdf(article.pdf_name); setPdfFile(null); setImageFile(null); setExistingImage(article.image_path); setClearImage(false); setOpen(true); setError(''); }}><Pencil /></Button><Button size="icon" variant="ghost" disabled={remove.isPending} aria-label={`Remove ${article.title}`} title="Remove article" onClick={() => { if (window.confirm(`Remove “${article.title}”?`)) remove.mutate({ id: article.id, path: article.pdf_path, imagePath: article.image_path }); }}><Trash2 /></Button></div>}
      </article>)}
    </div>
    {!visibleArticles.length && <div className="py-20 text-center"><BookOpen className="mx-auto mb-5 h-8 w-8 text-rose" aria-hidden="true" /><h2 className="font-serif text-2xl text-ink">{levelFilter === 'all' ? 'No articles yet' : `No ${schoolLevelLabel(levelFilter).toLowerCase()} articles yet`}</h2><p className="mt-3 text-sm text-muted-foreground">New writing will appear here.</p></div>}
      </TabsContent>
    </Tabs>
    {!user && <div className="mt-8 border-t border-border pt-6"><Button asChild variant="link"><Link to="/auth">Sign in to submit an article</Link></Button></div>}
    <Dialog open={Boolean(reader)} onOpenChange={(value) => { if (!value) setReader(null); }}><DialogContent className="flex h-[90dvh] w-[calc(100%-2rem)] max-w-5xl flex-col gap-3 p-4 sm:p-6"><DialogHeader className="shrink-0 pr-7"><DialogTitle className="break-words font-serif text-2xl">{reader?.title}</DialogTitle><DialogDescription>PDF article</DialogDescription></DialogHeader>
      {pdfRead.isPending && <p role="status" className="py-8 text-muted-foreground">Opening PDF…</p>}
      {pdfRead.isError && <div role="alert"><p className="text-destructive">This PDF could not be opened.</p><Button variant="outline" onClick={() => pdfRead.refetch()}>Try again</Button></div>}
      {pdfRead.data && <><div className="flex shrink-0 flex-wrap gap-2"><Button asChild variant="outline" size="sm"><a href={pdfRead.data} target="_blank" rel="noopener noreferrer"><ArrowUpRight />Open PDF</a></Button><Button asChild variant="outline" size="sm"><a href={`${pdfRead.data}&download=`} target="_blank" rel="noopener noreferrer"><Download />Download PDF</a></Button></div><iframe title={`${reader?.title} PDF reader`} src={pdfRead.data} className="min-h-0 w-full flex-1 rounded-sm border border-border bg-muted" /></>}
    </DialogContent></Dialog>
  </main>;
}