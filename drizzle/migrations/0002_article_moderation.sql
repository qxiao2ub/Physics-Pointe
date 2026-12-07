ALTER TABLE public.article_links ADD COLUMN status text NOT NULL DEFAULT 'approved' CHECK (status IN ('pending','approved','rejected'));
ALTER TABLE public.article_links ALTER COLUMN status SET DEFAULT 'pending';
ALTER TABLE public.article_links ADD COLUMN submitted_by uuid DEFAULT auth.uid();
DROP POLICY public_articles ON public.article_links;
DROP POLICY owner_add_articles ON public.article_links;
CREATE POLICY public_approved_articles ON public.article_links FOR SELECT TO anon,authenticated USING (status = 'approved');
CREATE POLICY own_submissions_read ON public.article_links FOR SELECT TO authenticated USING (submitted_by = auth.uid());
CREATE POLICY owner_read_all ON public.article_links FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY submit_articles ON public.article_links FOR INSERT TO authenticated WITH CHECK (submitted_by = auth.uid() AND (status = 'pending' OR public.has_role(auth.uid(),'admin')));