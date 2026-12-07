import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ImageIcon } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/components/account-provider';
import { ARTICLE_IMAGE_BUCKET } from '@/lib/article-images';

export function ArticleImage({ path, file, title }: { path: string | null; file?: File | null; title: string }) {
  const { user } = useAccount();
  const [preview, setPreview] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!file) { setPreview(null); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  useEffect(() => { setFailed(false); }, [path, file]);
  const image = useQuery({
    queryKey: ['article-image', path, user?.id], enabled: Boolean(path) && !file,
    staleTime: 240_000, refetchInterval: 240_000,
    queryFn: async () => {
      if (!path) throw new Error('No picture selected.');
      const { data, error } = await supabase.storage.from(ARTICLE_IMAGE_BUCKET).createSignedUrl(path, 300);
      if (error) throw error;
      return data.signedUrl;
    },
  });
  const src = preview ?? image.data;
  return <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
    {src && !failed ? <img src={src} alt={title} onError={() => setFailed(true)} className="h-full w-full object-cover" />
      : <div className="flex h-full items-center justify-center text-muted-foreground"><ImageIcon className="h-8 w-8" aria-hidden="true" />{(image.isError || failed) && <span className="sr-only">Picture unavailable</span>}</div>}
  </div>;
}