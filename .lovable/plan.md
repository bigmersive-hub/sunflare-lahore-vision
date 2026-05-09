Remove the TrustBadges block from `src/components/site/Footer.tsx`:

- Delete the wrapper div (lines 85–87) that renders `<TrustBadges variant="compact" />`.
- Remove the now-unused `TrustBadges` import at the top of the file.

`TrustBadges.tsx` itself stays in the codebase since it may be used elsewhere.