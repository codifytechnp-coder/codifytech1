<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Retain the named agency sections as separate React components, composed by the TanStack index route, to preserve the imported structure without replacing the framework.
- Keep bilingual copy behind one language context and shared content data so switches update the whole page instantly.
- Keep editable portfolio entries in a shared data module and resolve local project pages through a dynamic TanStack route so thumbnail links never lead to missing pages.
- Contact submissions hand off to the email client until a real delivery service is connected; never simulate a sent message.
- Use AnimatedMain for home and project entrances after hydration, keeping content visible without JavaScript, animating each group only once, and respecting reduced-motion preferences.
- Apply tactile feedback through the shared Button and site link selectors so all interactive controls follow the same reduced-motion behavior.
- Render team cards as external links only when a real LinkedIn URL is configured; empty destinations remain noninteractive to avoid invented profiles.
- Serve the shared site logo through an asset pointer and derive a padded, 64px transparent favicon from the same source so branding remains consistent without shipping a full-size favicon.
- Keep the contact email and editable social destinations in shared content data, and render social controls through a shared component so every page uses consistent destinations.
