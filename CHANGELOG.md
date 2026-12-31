# Changelog

What changed in the family tree component, its registry item and this site, newest first and grouped by day. Chores, CI and formatting are left out.

## 2026-12-31

### Removed

- The shadcn/ui link in the site footer.

## 2026-12-27

### Added

- A changelog page on the site.

### Changed

- The component imports `cn` from the [`cn`](https://www.npmjs.com/package/cn) package instead of `@/lib/utils`, and the registry item lists `cn` as its one dependency, so `shadcn add` installs it.

## 2026-12-24

### Fixed

- The hero mark is hidden on small screens, and the install command is cut short with an ellipsis below large screens instead of overflowing.

## 2026-12-20

### Changed

- The header marks the current page with a line of the accent colour, as on ryck.dev.

## 2026-12-19

### Fixed

- Each page has its own canonical link, title and description.

## 2026-12-18

### Added

- An animated share card, as a GIF and as an MP4 for apps like Telegram that only animate video.

## 2026-11-30

### Fixed

- The install command wraps on phones instead of overflowing.
- The header shows only the mark on phones, so the navigation fits.

## 2026-11-27

### Added

- The logo next to the home page's hero.

### Changed

- The site follows ryck.dev's colours, mono font and corner radius.
- A new logo for the favicon, header mark, app icons and share image.

### Fixed

- Accessibility failures found by axe against WCAG 2.2 AA, including the default button's hover text contrast.

## 2026-09-02

### Added

- Person cards show an icon for each person's sex.

## 2026-08-25

### Added

- First release: the family tree component as a shadcn registry item, with generation layers, relationship connectors, kinship badges, focus-relative branch colours and pan/zoom.
- The site, with a playground, documentation and a real-world example at [/gonzalez](https://shadcn-family-tree.ryck.dev/gonzalez).
