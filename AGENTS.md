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

## Application structure
- Preserve imported Nexo Business feature modules and custom UI; this keeps the established prototype intact.
- Append presentation styles under the final part 3c section; this avoids rewriting existing design rules.
- Use the existing vertical context for demonstration vertical and profile selection; this keeps menu and labels live across pages without duplicating providers.
- Keep settings and platform data in React state with explicit mocks and no real service calls; this is a visual prototype, not authenticated administration.
- Reuse one EditableList for all settings list tabs; this keeps creation, editing, duplication and confirmation behavior consistent.
- Use native details/summary for help accordions; this retains keyboard behavior without another dependency.
- Keep TanStack file routes and unique leaf head metadata; this preserves typed navigation and per-page titles.
- Keep dental drawing and selection in dedicated browser-safe region components sharing the existing FDI identifiers; this updates services and quotes together without changing stored region formats.
- Keep stock movements in feature-local mock state and validate balance changes in a pure helper; this prevents negative demo inventory without adding real persistence.
