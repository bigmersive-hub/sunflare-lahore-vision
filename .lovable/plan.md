## Fix the "Calculate My Savings" form layout on mobile/tablet

### What's wrong
The homepage savings form is the `calculator` variant of `LeadForm` (`src/components/site/LeadForm.tsx`, lines 167-203). It uses:

```
<div class="flex flex-col sm:flex-row gap-2">
  [Bill input]
  [Phone input]
  [Calculate My Savings button]
</div>
```

The `sm:flex-row` breakpoint kicks in at **640px**. Your current preview is **735px wide** (tablet/large phone), so the layout flips into a single row — but three controls don't fit comfortably, the button gets squeezed against the right edge and looks misaligned/clipped. It only looks correct on very small phones (<640px) and on full desktop.

### The fix
In `src/components/site/LeadForm.tsx`, calculator variant only:

1. Change the row container from `flex-col sm:flex-row` to `flex-col lg:flex-row` so the inputs+button only sit inline on true desktop (≥1024px). On phones and tablets they stack cleanly.
2. Make the submit button full-width when stacked, auto-width when inline: add `w-full lg:w-auto` to the Calculate My Savings button.
3. Keep the inputs at `flex-1` width so they fill the row on desktop.

### Out of scope
- The `full` variant (used on contact pages) already stacks correctly on mobile (`flex-col sm:flex-row` for two equal-width buttons), no change needed.
- No copy, color, or business-logic changes.

### Verification
After the edit I'll re-check the homepage at 735px (current viewport) and at 390px (phone) via the preview to confirm the button sits cleanly under the inputs.
