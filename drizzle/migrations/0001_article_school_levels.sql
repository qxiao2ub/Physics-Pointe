ALTER TABLE public.article_links ADD COLUMN school_level text;
ALTER TABLE public.article_links ADD CONSTRAINT article_links_school_level_allowed CHECK (school_level IN ('elementary', 'middle', 'high'));
COMMENT ON COLUMN public.article_links.school_level IS 'School reading level; NULL preserves existing articles until the owner classifies them.';