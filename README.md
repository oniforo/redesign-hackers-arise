# Hackers Arise

A redesign of the [Hackers Arise](https://hackers-arise.com/) website, built
with [Next.js](https://nextjs.org/) (App Router), [MUI](https://mui.com/),
and [Tailwind CSS](https://tailwindcss.com/).

This is an unofficial, educational reimplementation of the Hackers Arise
site — a resource for tutorials on hacking, digital forensics, Linux,
networking, and wireless security. All original content and branding
belong to [hackers-arise.com](https://hackers-arise.com/); this project
rebuilds its layout and content as a modern React/Next.js app for
learning purposes.

## Tech stack

- [Next.js 13](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [MUI (Material UI)](https://mui.com/) + [Emotion](https://emotion.sh/) for components/styling
- [Tailwind CSS](https://tailwindcss.com/) for utility styling
- [Fontsource Roboto](https://fontsource.org/fonts/roboto) for typography

## Getting started

Install dependencies (the project uses [pnpm](https://pnpm.io/), as tracked
by `pnpm-lock.yaml`):

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

Other available scripts:

```bash
pnpm build   # production build
pnpm start   # run the production build
pnpm lint    # lint with next lint
```

## Project structure

The site is organized into topic sections under `src/app`, each following
the same pattern: a `page.js` that renders a `Banner` and a grid of
`PostCard`s sourced from a local `data.json` of posts.

```
src/app/
├── layout.js                     # root layout: fonts, navbar, page metadata
├── page.js                       # home page
├── components/
│   ├── common/Navbar.js          # top navigation between sections
│   └── ui/
│       ├── Banner.js             # section header banner
│       └── PostCard.js           # post preview card
├── fundamentals/                 # Hacking Fundamentals section
│   ├── page.js
│   ├── data.json
│   └── networking-basics-1/      # full tutorial page (example long-form post)
│       └── page.js
├── linux/                        # Linux Fundamentals section
├── networking/                   # Networking Fundamentals section
├── wireless/                     # Wireless Hacking section
└── forensics/                    # Digital Forensics section
```

Each section's `data.json` holds the list of posts (title, description,
date, and a link back to the original article on hackers-arise.com) that
the section's `page.js` renders as `PostCard`s. The
`fundamentals/networking-basics-1` page is a fully reproduced tutorial,
showing the pattern for turning an external post into a native page.

## Assets

Images used across the UI live in `public/`:

- `matrix.png` — banner background image
- `matrix.jpg` — post card thumbnail image
- `card.png` — OpenGraph preview image used in page metadata
