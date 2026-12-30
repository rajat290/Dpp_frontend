# FibraTrace Frontend

Next.js application for the FibraTrace supply-chain data platform. The NestJS API and PostgreSQL migrations are maintained separately in [Dpp_backend](https://github.com/rajat290/Dpp_backend).

## Local development

- `npm ci`
- Copy `.env.example` to `.env.local` and set `DPP_API_URL` to the backend API.
- `npm run dev`

## Build

- `npm run build`
- `npm start`

The frontend is independently deployable. Configure `DPP_API_URL` as a server-side environment variable in the hosting platform.
