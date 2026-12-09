This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Answers

- Why do we await `params` in Next.js 16?
`Answer:` In Next.js 16, `params` is asynchronous, so await it before reading dynamic route values.
- When does `loading.tsx` show, and when does `error.tsx` show?
`Answer:` `loading.tsx` appears while a route segment is loading, while `error.tsx` appears when that segment throws an error.
- Why must `error.tsx` start with `"use client"`?
`Answer:` `error.tsx` must be a Client Component because error boundaries use client-side React features.

## SEARCHABLE PROJECTS PAGE

Answer in your own words, 1 to 2 sentences each:

- Which of your files are Client Components, and why?
- `Answer:` The project-search.tsx and favorite-button.tsx are Client Components because they use useState and allow users to interact with the page. The error.tsx and like-button.tsx are also Client Components because they need client-side features.
- Why is your /projects page not a Client Component?
- `Answer:` My /projects page is not a Client Component because its job is only to get and display the project list. It does not need any interactive features like useState.
- How does the list get from the server page to the search box?
- `Answer:` The server page gets the project list from lib/projects.ts and passes it to ProjectSearch through props. The search box then uses that list to show the projects that match what the user types.