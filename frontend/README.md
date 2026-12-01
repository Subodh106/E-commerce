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

## Home data

The home page loads featured products and category counts from the public
`GET /api/v1/home` backend endpoint through TanStack Query. The response includes
the eight most recently created products and all categories with their product
counts.

## Authentication and admin setup

Only `/login`, `/signup`, and `/admin/login` are public frontend pages. Other
pages require a valid session, and every `/admin` page requires an `ADMIN`
account. Regular signup always creates a `USER`. An authenticated admin can
create additional admins at `/admin/register`; provision the first admin through
a trusted database/bootstrap process before using that page.

The backend reads database, Cloudinary, and JWT credentials from environment
variables: `DATABASE_PASSWORD`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`,
`CLOUDINARY_API_SECRET`, and `APP_JWT_SECRET` (at least 32 bytes). Set
`APP_AUTH_COOKIE_SECURE=true` when serving over HTTPS. Configure
`DATABASE_URL`, `DATABASE_USERNAME`, and `APP_CORS_ALLOWED_ORIGIN` for the
deployment environment as needed.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
