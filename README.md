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


## Answer

    -Why do we await params in Next.js 16?
    params is a Promise in Next.js 16, so we await it to get the actual route values like slug.
    -When does loading.tsx show, and when does error.tsx show?
    loading.tsx shows while the page is still loading, and error.tsx shows when the page throws an error.
    -Why must error.tsx start with "use client"?
    error.tsx must start with "use client" because error boundaries need client-side features like the retry button's onClick, which Server Components can't provide.

## Favotire Button

    Which file has "use client", and why does it need it?
    favorite-button.tsx has it because it uses useState and an onClick handler, which only work in Client Components.

    Why does your project page not have "use client"? 
    The page only fetches and displays data and doesn't need state or event handlers, so it can stay a Server Component, and it only imports the small client component it needs.

    What did the error say when you removed "use client"? 
    It said useState only works in a Client Component and told me to add the "use client" directive to the file (copy the exact wording from your own screen).

    If you refresh, does the button go back to "Add to favorites"? Why? 
    Yes, because useState only stores the value in memory for that page load, so a refresh resets it to the default false.


# Searchable Projects Page

1 Which of your files are Client Components, and why?
   `search-box.tsx` and `favorite-button.tsx` are Client Components because they use `useState` to remember the typed text and the favorite status.

2 Why is your /projects page not a Client Component?
   It only reads the project data and shows the list, so it needs no state or event handlers and can stay on the server.

3 How does the list get from the server page to the search box?
   The server page imports `projects` and passes it to `<SearchBox projects={projects} />` as a prop, and the search box filters that list.