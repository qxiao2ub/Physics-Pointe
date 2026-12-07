CREATE TYPE public.app_role AS ENUM ('admin');
CREATE TABLE public.user_roles (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE, role public.app_role NOT NULL, UNIQUE(user_id,role));
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_roles ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE FUNCTION public.has_role(_user_id uuid, _role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role); $$;
REVOKE ALL ON FUNCTION public.has_role(uuid,public.app_role) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) TO authenticated;
CREATE TABLE public.profiles (id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE, display_name text NOT NULL DEFAULT '', avatar_url text NOT NULL DEFAULT '');
GRANT SELECT,UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_profile_read ON public.profiles FOR SELECT TO authenticated USING (id = auth.uid());
CREATE POLICY own_profile_update ON public.profiles FOR UPDATE TO authenticated USING (id = auth.uid()) WITH CHECK (id = auth.uid());
CREATE FUNCTION public.sync_account() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ BEGIN
INSERT INTO public.profiles(id,display_name,avatar_url) VALUES (NEW.id,coalesce(NEW.raw_user_meta_data->>'display_name',NEW.raw_user_meta_data->>'full_name',''),coalesce(NEW.raw_user_meta_data->>'avatar_url','')) ON CONFLICT (id) DO NOTHING;
IF lower(NEW.email) = 'chengemily868@gmail.com' AND NEW.email_confirmed_at IS NOT NULL THEN
INSERT INTO public.user_roles(user_id,role) VALUES (NEW.id,'admin') ON CONFLICT DO NOTHING;
ELSE
DELETE FROM public.user_roles WHERE user_id = NEW.id AND role = 'admin';
END IF;
RETURN NEW; END; $$;
REVOKE ALL ON FUNCTION public.sync_account() FROM PUBLIC;
CREATE TRIGGER sync_account_on_auth AFTER INSERT OR UPDATE OF email,email_confirmed_at ON auth.users FOR EACH ROW EXECUTE FUNCTION public.sync_account();
INSERT INTO public.profiles(id,display_name,avatar_url) SELECT id,coalesce(raw_user_meta_data->>'display_name',raw_user_meta_data->>'full_name',''),coalesce(raw_user_meta_data->>'avatar_url','') FROM auth.users;
INSERT INTO public.user_roles(user_id,role) SELECT id,'admin'::public.app_role FROM auth.users WHERE lower(email) = 'chengemily868@gmail.com' AND email_confirmed_at IS NOT NULL;
CREATE TABLE public.article_links (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title text NOT NULL CHECK (length(trim(title)) > 0), url text NOT NULL CHECK (url ~ '^https?://[^[:space:]]+$'), description text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.article_links TO anon;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.article_links TO authenticated;
GRANT ALL ON public.article_links TO service_role;
ALTER TABLE public.article_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY public_articles ON public.article_links FOR SELECT TO anon,authenticated USING (true);
CREATE POLICY owner_add_articles ON public.article_links FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY owner_edit_articles ON public.article_links FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY owner_remove_articles ON public.article_links FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));