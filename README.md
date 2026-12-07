# Taguig Scholarship Portal

React and Vite conversion of the original Taguig Scholarship Portal prototype. Tailwind CSS is configured through the Vite plugin.

## Run locally

```sh
npm install
npm run dev
```

Use `npm run lint` to check the source and `npm run build` to create a production build in `dist/`.

The portal includes an application form, student record and overview, live requirements search, notification filters, a mobile menu, and the original announcement and sample disbursement history. Applications, profile changes, and notification preferences live in React state for the current session. The account screens simulate navigation and form validation. Use sample information in the demo.

The original contains a document checklist and placeholder PDF links. This version opens the checklist from the requirements cards.
