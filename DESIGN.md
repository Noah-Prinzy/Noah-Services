# DESIGN.md: Noah Devs

The look of the site, agreed with Noah on 2027-01-01. Values live in `app/globals.css`, fonts in `lib/fonts.ts`.

## Idea

The logo is a hexagon with a cube in it. The site is one page with one cube. While the visitor scrolls, the cube comes apart into blocks and builds the next part: prices, projects, the logo, "HELLO". A visitor types their business name and sees it on a website, a shop and an app, one on each side of the cube.

## Page

- One page, plain scrolling: `#home`, `#prices`, `#work`, `#about`, `#start`. There is no menu.
- The logo is the black floor under the cube, and large again at the end, where it leads back to the top.
- Reading pages (`/about`, `/contact`, `/work/<project>`) start with a "Back" link.

## Colour

White first, black for text and structure, emerald `#00a372` as the accent only. Text on emerald is black, because white on it fails the contrast rule. No blue. The colours inside the samples and the project screens are their own.

## Type

- Headings, project names and package names: Grenze Gotisch 600.
- Everything else: Instrument Sans.
- Shrikhand, Rozha One, Big Shoulders Stencil and Caprasimo appear only inside the sample sites on the cube.

## Shape

Square corners. Thin lines instead of boxes.

## Movement

- The blocks move only when the page moves to another part, or when a visitor turns the cube, types, or picks a project.
- Titles land letter by letter like the blocks (`components/site/title.tsx`). Short lines change into the next (`morph.tsx`). Digits roll (`price.tsx`).
- With reduced motion everything appears in place. A button on the first screen turns movement on.
- Without 3D the page still works: the flat logo, the project picture and all the text.

## Prices

- Each package is built from cubes: more work, more cubes (`components/home/builds.ts`).
- Prices change from shillings to dollars to pounds every 10 seconds while they are on screen. Tapping a price moves to the next one and stops the change.

## Words

- Professional and plain. No place names in the site's own text, no jargon in headings, no em dashes, middle dots or emoji.
- School certificates are described, never pictured: they show a date of birth and a student number.
