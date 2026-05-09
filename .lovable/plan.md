## Replace all imagery with Pakistan-specific solar photos

Audit shows many stock Unsplash images on the site feature foreign people, generic Western homes, or non-solar imagery (e.g. wind turbines on `heroBattery` / `heroSun`). I'll replace them with AI-generated Pakistan-context solar photos saved as project assets.

### Images to generate (saved to `src/assets/`)

**Hero images (wide, 1600×900):**
1. `hero-rooftop-lahore.jpg` — Pakistani residential rooftop in Lahore with solar panels at golden hour
2. `hero-city-lahore.jpg` — Lahore skyline with solar-powered homes at dusk
3. `hero-battery-room.jpg` — wall-mounted lithium battery + hybrid inverter in a Pakistani home utility area (replaces the windmill image)
4. `hero-family-pk.jpg` — Pakistani family in a sunlit home with subtle solar reference
5. `hero-install-team.jpg` — Pakistani solar technicians in branded uniforms installing panels on a Lahore rooftop
6. `hero-panels-close.jpg` — close-up of mono-PERC panel array, Lahore sun
7. `hero-team-pk.jpg` — Pakistani Big Tech Solar team standing in front of a completed installation
8. `hero-premium.jpg` — premium Pakistani villa with full rooftop solar + battery setup
9. `hero-office-pk.jpg` — Pakistani commercial building (factory/plaza) with rooftop solar
10. `hero-consultant-pk.jpg` — Pakistani solar consultant on a video call with homeowner, blueprints visible

**Section images (1200×800):**
11. `home-solar-lahore.jpg` — modern Lahore home with full rooftop array
12. `panels-roof-pk.jpg` — clean panel rows on a Pakistani residential roof
13. `home-lit-pk.jpg` — Pakistani family room lit during load shedding (battery powered)
14. `monitoring-app.jpg` — phone showing solar monitoring app, Pakistani context
15. `warranty-handshake.jpg` — Pakistani technician handing warranty documents to homeowner
16. `team-consult-pk.jpg` — Pakistani consultant explaining quote to family at dining table
17. `tech-inspect-pk.jpg` — Pakistani technician inspecting panels with multimeter
18. `card-residential-pk.jpg` — Pakistani home with rooftop solar (card thumbnail)
19. `card-commercial-pk.jpg` — Pakistani factory rooftop with industrial solar (card thumbnail)
20. `inverter-pk.jpg` — wall-mounted hybrid inverter installed in Pakistani utility room

### What gets removed
- All stock Unsplash photos featuring foreign/Western people
- The wind-turbine image currently used as `heroBattery` and `heroSun`
- Generic stock office/team photos
- Foreign testimonial avatars (replaced with neutral initial-based avatars — no people photos needed since `ReviewCard` already uses initial circles)

### Code changes
- **`src/lib/images.ts`** — replace every Unsplash URL with an `import` from `@/assets/...` to the new generated images. Keys stay the same so no consumer page needs to change.
- **`src/components/site/Testimonials.tsx`** — if it uses `TESTIMONIAL_AVATARS`, switch to initial-based avatars (no foreign faces). Will check during implementation.

### Generation approach
- Use `imagegen` premium tier for the 3 hero images most visible above the fold (homepage hero, About hero, Battery hero already done).
- Use `fast` tier for the rest (still photorealistic, much cheaper).
- All prompts will explicitly specify: South Asian / Pakistani people, Lahore-style architecture (brick, beige stucco, modern villas), South Asian male technicians in Big Tech Solar branded shirts, no Western faces, no wind turbines, no nuclear/hydro.

### Out of scope
- Battery Storage page images (already custom-generated last session, all solar-relevant — won't touch).
- Founder photo on About page (already your real photo).
- Logo (no change).

### Estimated time
~3–4 minutes of generation (run in parallel where possible), then a single edit to `src/lib/images.ts` swaps everything site-wide.
