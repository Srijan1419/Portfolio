# Srijan Singh: portfolio site

A single-page personal portfolio for Srijan Singh, a B.Tech IT graduate (2026) in Bengaluru. It lists experience, projects, education, skills and contact details.

Live site: https://portfolio-tau-eight-vi9n3srypi.vercel.app

The site began as a third-party portfolio template. I rewrote the content, removed other people's logos and links, and fixed the code so it lints and builds.

## What is on the page

About (with a resume download), Skills, Experience, Projects, Education and certifications, and Contact. The projects are links to GitHub repositories; none has a live demo link.

## Tech

From `package.json`:

- React 18 and Vite 6
- Tailwind CSS 3
- `@emailjs/browser` for the contact form
- `react-toastify` for form messages
- `react-typing-effect` and `react-parallax-tilt` for the About section effects
- `react-icons` for icons
- ESLint 9 for linting

`react-router-dom` is listed as a dependency but no code imports it.

## Run it

Needs Node.js 18 or later.

```bash
npm install
npm run dev       # development server, usually http://localhost:5173
npm run lint
npm run build     # output in dist/
npm run preview   # serve the built site locally
```

## Environment variables

The contact form uses EmailJS. Set these in a `.env` file (see `.env.example`), or in the Vercel project settings:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

If any of the three is missing, the form is not shown. The page shows "Email me at srijan1419@gmail.com" with a mailto link instead. If all three are set but sending fails, the form shows an error message with the same email link. These values are built into the public JavaScript, so use an EmailJS public key and never a private one.

## What works and what does not

- Works: all sections, the resume download, and the email fallback.
- The contact form works only when the three variables are set and the EmailJS template accepts the fields `user_email`, `user_name`, `subject` and `message`.
- No automated tests exist. Checks are `npm run lint` and `npm run build`.

## Deployment

The project is deployed on Vercel. `vercel.json` sets the Vite framework, the `npm run build` command and the `dist` output folder. The `deploy` scripts in `package.json` use the Vercel CLI.

## Notes on lint

The ESLint config turns off `react/prop-types`. The components are plain JavaScript without PropTypes, and the only component it flagged was `BlurBlob` (two props, `position` and `size`, reported 6 times). No other rules were turned off.
