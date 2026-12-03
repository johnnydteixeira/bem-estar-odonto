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

## Application conventions
- Keep clinic contact data and WhatsApp/maps URL construction in a shared browser-safe module, with contact-rule tests to prevent unit mix-ups.
- Every appointment CTA (header, hero, sections, treatment cards, floating button) links straight to the main WhatsApp number; only a unit card's own button uses that unit's number.
- WhatsApp CTAs use a single native anchor through Button asChild; GTM alone tracks link clicks, with no parallel gtag/dataLayer conversion calls or programmatic navigation, to avoid duplicate conversions.
- Use the global CSS semantic theme and shared Button variants for presentation; images live in public/images and are referenced by absolute /images paths (asset CDN URLs 404 on Netlify).
- Keep patient quotes in a focused review component with original source links and unit attribution so testimonials remain traceable.
