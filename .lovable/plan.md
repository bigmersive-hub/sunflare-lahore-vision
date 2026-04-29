## Plan: Rebrand site palette to match Big Tech Solar logo

Before adding the Commercial/Industrial Solar page, swap the global color system so the entire site reflects the logo's palette.

### Colors extracted from the logo

| Role | Source in logo | Hex | HSL |
|---|---|---|---|
| Primary (warm sun) | Sun orange edge | `#FF8A1F` | `28 100% 56%` |
| Primary glow | Sun yellow center | `#FFD24A` | `45 100% 64%` |
| Brand dark (navy/slate) | Panel dark cells & wordmark | `#0B0F1A` | `222 40% 7%` |
| Brand dark-2 (steel blue) | Panel mid-tone | `#2A3A4F` | `213 30% 24%` |
| Soft sky (panel highlights) | Light blue reflection on panels | `#B8CDDB` | `204 30% 79%` |
| Background light | Page surface (warm off-white to harmonize with sun) | `#FAF7F2` | `38 33% 97%` |
| Text | Brand dark | `#0B0F1A` | `222 40% 7%` |
| Text muted | Cool slate | `#5A6A7E` | `213 16% 42%` |
| Border | Cool gray | `#E2E6EC` | `216 16% 91%` |

The accent shifts from the current pure orange (`#FF6B2C`) to a slightly warmer, more golden orange that matches the logo's sun (`#FF8A1F` → glow `#FFD24A`). This gives gradients and glows a true sun-like feel.

### Files to update

1. **`src/index.css`** — replace the `:root` token values:
   - `--primary` / `--accent` / `--ring` → `28 100% 56%`
   - `--primary-glow` → `45 100% 64%`
   - `--secondary` (and `--solar-navy`) → `222 40% 7%`
   - `--solar-navy-2` → `213 30% 24%`
   - `--solar-orange` → `28 100% 56%`
   - `--solar-orange-glow` → `45 100% 64%`
   - `--solar-gray` / `--muted` → `38 33% 97%` (warm off-white)
   - `--foreground` / `--solar-text` → `222 40% 7%`
   - `--solar-text-muted` / `--muted-foreground` → `213 16% 42%`
   - `--border` / `--input` → `216 16% 91%`
   - Update `--gradient-orange` to flow `#FF8A1F → #FFD24A` (sun-like).
   - Update `--gradient-mesh` orange/yellow stops to match.
   - Update `--shadow-glow` to use new orange.
   - Add a new optional token `--solar-sky: 204 30% 79%` for subtle panel-highlight accents (used sparingly in card backgrounds / dividers).

2. **`tailwind.config.ts`** — add `"solar-sky": "hsl(var(--solar-sky))"` so the new token is usable in classes. No other changes needed (existing tokens read from CSS vars).

3. **No component code changes required.** Because every component already uses semantic tokens (`bg-solar-navy`, `text-solar-orange`, `bg-primary`, `bg-gradient-orange`, etc.), swapping the CSS variables automatically restyles the entire site — Navbar, Hero, buttons, lead form, footer, Residential Solar page, etc.

4. **Logo asset** — copy the uploaded logo into `src/assets/bigtech-logo.png` so the Navbar/Footer can use the real brand mark instead of a text wordmark. Wire it into:
   - `src/components/site/Navbar.tsx` (replace text logo)
   - `src/components/site/Footer.tsx` (replace text logo)

### Visual outcome

- Buttons, CTAs, accents → warm sun orange with a golden glow on hover/focus.
- Dark sections (hero overlay, CTA band, footer) → deeper, slightly cooler navy that matches the logo's panel cells.
- Page background → subtle warm off-white (instead of pure cool gray) to harmonize with the sun.
- Hero mesh gradient → reads as a true "sunrise over panels" rather than generic orange-on-navy.

### After approval

Once the palette is in place, I'll proceed with the previously-approved nav cleanup + Commercial/Industrial Solar page in the next step.

Approve to apply the rebrand.