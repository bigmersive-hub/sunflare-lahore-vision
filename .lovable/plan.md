## Fix: Add Close Button to Chat Panel Header

### Problem
The `ChatWidget` panel has no close button in its header. On mobile, the panel spans nearly the full viewport, and the only toggle is the floating action button behind it—making it hard for users to dismiss the chat.

### Solution
Add an explicit close (X) button inside the chat panel header, next to the existing voice-toggle button.

### Changes
1. **src/components/site/ChatWidget.tsx**
   - Import `X` icon (already imported for the FAB, just reuse).
   - Add a close button in the header row (right side, next to the voice-toggle).
   - On click, call `setOpen(false)` and stop any ongoing speech synthesis.
   - Ensure the button has good touch target size (min 32×32 px) for mobile accessibility.

### No other files affected.
