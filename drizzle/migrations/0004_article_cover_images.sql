ALTER TABLE public.article_links ADD COLUMN image_path text;
CREATE FUNCTION public.validate_article_image() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
 IF NEW.image_path IS NOT NULL AND (TG_OP = 'INSERT' OR NEW.image_path IS DISTINCT FROM OLD.image_path) THEN
  IF auth.uid() IS NULL OR NEW.image_path !~ ('^' || auth.uid()::text || '/[0-9a-f-]{36}\.(jpg|png|webp)$') THEN RAISE EXCEPTION 'Invalid article image path'; END IF;
  IF NOT EXISTS (SELECT 1 FROM storage.objects WHERE bucket_id = 'article-images' AND name = NEW.image_path AND metadata->>'mimetype' IN ('image/jpeg','image/png','image/webp')) THEN RAISE EXCEPTION 'Article image missing'; END IF;
 END IF;
 RETURN NEW;
END; $$;
REVOKE ALL ON FUNCTION public.validate_article_image() FROM PUBLIC;
CREATE TRIGGER validate_article_image BEFORE INSERT OR UPDATE ON public.article_links FOR EACH ROW EXECUTE FUNCTION public.validate_article_image();
CREATE FUNCTION public.article_image_is_approved(file_path text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS (SELECT 1 FROM public.article_links WHERE image_path = file_path AND status = 'approved'); $$;
REVOKE ALL ON FUNCTION public.article_image_is_approved(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.article_image_is_approved(text) TO anon,authenticated;
CREATE FUNCTION public.article_image_is_attached(file_path text) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS (SELECT 1 FROM public.article_links WHERE image_path = file_path); $$;
REVOKE ALL ON FUNCTION public.article_image_is_attached(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.article_image_is_attached(text) TO authenticated;
CREATE POLICY article_image_upload ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'article-images' AND (storage.foldername(name))[1] = auth.uid()::text AND name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp)$');
CREATE POLICY article_image_public_read ON storage.objects FOR SELECT TO anon,authenticated USING (bucket_id = 'article-images' AND public.article_image_is_approved(name));
CREATE POLICY article_image_private_read ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'article-images' AND ((storage.foldername(name))[1] = auth.uid()::text OR public.has_role(auth.uid(),'admin')));
CREATE POLICY article_image_cleanup ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'article-images' AND NOT public.article_image_is_attached(name) AND ((storage.foldername(name))[1] = auth.uid()::text OR public.has_role(auth.uid(),'admin')));