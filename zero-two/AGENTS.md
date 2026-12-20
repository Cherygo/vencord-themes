# Zero Two Vencord themes

## Keep the three editions independent

- Thorn Garden uses gallery scene 3 (`art/roses-4K.jpg`). Phantom Signal uses scene 4 (`art/signal-4K.jpg`). Phantom Sunset uses the separate recolored scene (`art/sunset-4K.jpg`). Preserve all three source images when updating the themes. The other gallery studies are kept outside this repository.
- Edit the shared rules in `src/` and keep each palette, Home icon and motion specific to its scene. Rebuild all three outputs after shared changes. Avoid hand-editing generated CSS.
- Each `Zero-Two-*.theme.css` must work on its own in Vencord. Embed only its own artwork and effects. Check the decoded 3840 × 2160 image, fine detail and file size after compression.

## Polish the interface

- Use separate tints for Friends and chat. Give DMs, server channels and Online Friends enough contrast over the brightest artwork without darkening the server rail, member list or Active Now by accident.
- Use one translucent background per panel. Sakura Lake's starting points were 84% opacity in dark mode and 88% in light mode for Settings, menus, quick reactions and expression pickers. Clear redundant inner fills and keep text and icons opaque.
- Preserve Home navigation, hover, selection and keyboard focus. Respect custom profile themes. Tint stream margins without styling the video itself.
- Check Discord and Vencord Settings, activity and voice panels, server tooltips, submenus, emoji/GIF/sticker pickers, ordinary profiles, search, autocomplete and dialogs. Check muted, focused, selected and destructive actions in both appearances.

## Protect responsiveness

- Scope selectors to the relevant pane and verify them against current Discord markup. Avoid hardcoded class hashes and root-level `:has()`. Server hover and tooltip insertion previously triggered expensive style recalculation.
- Prefer a few static layers animated with transform or opacity. Avoid per-particle SVG animations, full-window repaints and blur on frequently opened surfaces. Honor reduced motion, manual motion controls and high contrast.
- Test each built theme separately. Verify that wallpaper shows through Friends and chat, motion stops when disabled, and nested panels retain the intended contrast.
- Compare idle rendering, repeated server hovers, scrolling and opening pickers against unthemed Discord under matching conditions. Repeat noisy measurements and check the previous version for regressions. Report the environment and any unverified cases. Chromium fixtures can reveal CSS regressions but cannot establish native Discord performance.
