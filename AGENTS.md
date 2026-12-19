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

- Keep owner-supplied vehicle finance URLs in the browser-safe finance module keyed by stable vehicle ID; slugs and model names can change or be shared by multiple cars.
- Submit enquiries through a validated server function that stores the record before notifying the owner, with a per-record email key and honeypot; this keeps customer messages even when email fails and avoids exposing sending credentials.
