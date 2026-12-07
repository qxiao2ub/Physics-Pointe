ALTER TABLE public.article_links ADD COLUMN pdf_path text;
ALTER TABLE public.article_links ADD COLUMN pdf_name text;
ALTER TABLE public.article_links ADD CONSTRAINT article_pdf_metadata CHECK ((pdf_path IS NULL AND pdf_name IS NULL) OR (pdf_path IS NOT NULL AND pdf_name IS NOT NULL AND length(pdf_name) BETWEEN 1 AND 255));
CREATE FUNCTION public.validate_article_pdf() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 IF TG_OP = 'UPDATE' AND NEW.pdf_path IS DISTINCT FROM OLD.pdf_path THEN RAISE EXCEPTION 'PDF attachments cannot be changed after submission'; END IF;
 IF NEW.pdf_path IS NOT NULL THEN
  IF NEW.submitted_by IS NULL OR NEW.pdf_path !~ ('^' || NEW.submitted_by::text || '/[0-9a-f-]{36}\.pdf$') THEN RAISE EXCEPTION 'Invalid PDF attachment path'; END IF;
  IF NOT EXISTS (SELECT 1 FROM storage.objects WHERE bucket_id = 'article-pdfs' AND name = NEW.pdf_path AND metadata->>'mimetype' = 'application/pdf') THEN RAISE EXCEPTION 'PDF attachment missing'; END IF;
 END IF;
 RETURN NEW;
END; $$;
REVOKE ALL ON FUNCTION public.validate_article_pdf() FROM PUBLIC;
CREATE TRIGGER validate_article_pdf BEFORE INSERT OR UPDATE ON public.article_links FOR EACH ROW EXECUTE FUNCTION public.validate_article_pdf();
CREATE FUNCTION public.article_pdf_is_approved(file_path text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS (SELECT 1 FROM public.article_links WHERE pdf_path = file_path AND status = 'approved'); $$;
REVOKE ALL ON FUNCTION public.article_pdf_is_approved(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.article_pdf_is_approved(text) TO anon,authenticated;
CREATE FUNCTION public.article_pdf_is_attached(file_path text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS (SELECT 1 FROM public.article_links WHERE pdf_path = file_path); $$;
REVOKE ALL ON FUNCTION public.article_pdf_is_attached(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.article_pdf_is_attached(text) TO authenticated;
CREATE POLICY article_pdf_upload ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'article-pdfs' AND (storage.foldername(name))[1] = auth.uid()::text AND name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.pdf$');
CREATE POLICY article_pdf_public_read ON storage.objects FOR SELECT TO anon,authenticated USING (bucket_id = 'article-pdfs' AND public.article_pdf_is_approved(name));
CREATE POLICY article_pdf_private_read ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'article-pdfs' AND ((storage.foldername(name))[1] = auth.uid()::text OR public.has_role(auth.uid(),'admin')));
CREATE POLICY article_pdf_cleanup ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'article-pdfs' AND NOT public.article_pdf_is_attached(name) AND ((storage.foldername(name))[1] = auth.uid()::text OR public.has_role(auth.uid(),'admin')));