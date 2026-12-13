# School website demo

A demo website for a fictional nursery and primary school, Lumen Hill School. Every name, number, date and photo is a placeholder, and the site says so on every page.

## Make it a real school's site

1. Edit `src/school.js`. Every fact on the site comes from that one file: name, motto, contact details, hours, classes and fees, admission steps, values and the head teacher's message.
2. Set `demo: false` there. The contact form then opens WhatsApp to the school's number with the parent's message typed in.
3. Replace each `PhotoSlot` with the school's own photo, and `Crest` with its crest.
4. Remove `DemoBanner` from `Navbar.jsx` and update the page title and description in `index.html`.

## Run it

```
npm ci
npm run dev
```

React, Vite and Tailwind CSS v4. `vercel.json` sends every path to `index.html`, so links to inner pages work.
