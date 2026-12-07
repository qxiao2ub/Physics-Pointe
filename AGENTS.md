<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep article pages public with loader-backed TanStack Query reads; use authenticated browser mutations with database RLS for owner-only editing so public readers never need an account.
- Persist article reading levels on article_links and centralize allowed values and filtering in a browser-safe module so public filters and owner forms share one definition; leave legacy levels nullable rather than guessing their audience.
- Store profile fields in profiles and editor permissions in protected user_roles; assign roles only from confirmed auth email lifecycle events, never user-editable metadata.
- Keep one root account listener and shared navigation around Outlet so sign-in and sign-out remain consistent across all pages.
- Store article PDFs as immutable attachments in private storage; grant file reads only to the uploader, moderator, or readers of approved articles, and use short-lived signed URLs for the reader so pending files are never public.
- Store article cover pictures in private storage with uploader-scoped immutable file paths; allow owner replacement on articles and gate public signed-image reads on article approval so submission pictures remain private.
