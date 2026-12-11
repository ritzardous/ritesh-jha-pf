# Personal world

Development only. Run npm run dev to access Worlds and /personal. Both are disabled in production builds.

The shared Worlds dialog in src/common is the entry point on both sides. The router loads Personal.jsx on demand. Keep new features in their own folders with local data and CSS modules, then compose them in Personal.jsx.

- Update books/books.js or screen/screen.js to change a shelf. The first entry starts at the left. Omit status if no label is needed. Set cover to a local poster URL. Use spread for double covers. See ARTWORK.md for the original sources.
- Update treks/peaks.js for summits. Height is summit elevation. Map opens a place search. No personal track or ascent is inferred.
- To replace a drawing, put the photo in public/personal and add photo and alt fields to the corresponding peak, e.g. photo: '/personal/peb.webp', alt: 'View from Peb Fort'. Keep the illustration as the default.
- Add photography and activities as independent sections when real entries are available.

Before publishing, check both directions through Worlds, Escape, keyboard arrows, touch swipes and wraparound on both shelves.
