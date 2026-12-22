# Anne Wanjiku Muratha — Campaign Website

This repository contains the Next.js website for Hon. Anne Wanjiku Mugo Muratha, County Woman Representative for Kiambu.

The site presents her public profile, track record, priorities, and official contact and social channels. The single-page experience is built with the Next.js App Router and includes a responsive navigation menu.

## Features

- Responsive single-page campaign website
- App Router layout and homepage
- Locally optimized images through `next/image`
- Google fonts loaded through `next/font`
- Desktop and mobile navigation
- Centralized official social and Parliament links
- Email contact via `wanjikumugom@gmail.com`

## Tech stack

- Next.js 16
- React 19
- CSS Modules
- JavaScript

## Getting started

### Prerequisites

- Node.js 20.9 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000`. If port 3000 is already in use, Next.js will report another available port.

### Production build

```bash
npm run build
npm run start
```

The production server runs on `http://localhost:3000` by default.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run the configured Next.js lint command |

The project currently does not include a separate ESLint configuration or test suite.

## Project structure

```text
app/
  globals.css       Shared global styles
  layout.js         Root layout and metadata
  page.js           Homepage
  page.module.css   Homepage styles
components/
  Header.js         Site header and mobile navigation
  Header.module.css Header styles
lib/
  socialLinks.js    Official social and Parliament URLs
public/
  images/           Public site images
layout-preview.html Standalone HTML/CSS design reference
```

## Configuration

Official links are centralized in [lib/socialLinks.js](lib/socialLinks.js). Update that file to change:

- Facebook
- Instagram
- X (formerly Twitter)
- Parliament profile

The contact email is used in [app/page.js](app/page.js). Search for `wanjikumugom@gmail.com` if it needs to be updated.

Site-wide metadata is defined in [app/layout.js](app/layout.js).

## Images

Homepage images are stored in `public/images/`:

- `anne-hero.jpg` — hero background
- `anne-muratha.jpg` — biography portrait

Portrait-derived favicon assets are stored as `app/icon.png`, `app/favicon.ico`,
`public/favicon-16x16.png`, `public/favicon-32x32.png`, and
`public/apple-touch-icon.png`.

Keep original source images separate from optimized public assets. A duplicate portrait may also exist in `images/`; files in `public/` are the assets consumed by the Next.js site.

## Static preview

[layout-preview.html](layout-preview.html) is a standalone HTML/CSS design reference. It is not used by the Next.js application. It can be useful for visual comparison, but changes should be implemented in `app/` and `components/` for the deployed site.

## Content and publishing

Before public deployment, have campaign or communications staff verify:

- Biographical information
- Election and vote figures
- Committee assignments
- Career and education statements
- Official social and contact channels
- Campaign slogans and political claims

The site should include an official privacy notice and, if forms or analytics are added later, a consent/cookie notice appropriate to the deployment jurisdiction.

## Deployment

The project can be deployed to a Node.js-compatible platform or a Next.js host. For a typical deployment:

1. Install dependencies.
2. Run `npm run build`.
3. Start with `npm run start`, or use the hosting platform's Next.js integration.

Set the public site URL and environment variables in the hosting platform as needed. This project does not currently require environment variables.

## License

No license has been specified. Add a license before distributing or publishing source code publicly if reuse terms are intended.
