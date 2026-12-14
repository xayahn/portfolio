# Cyrus Josh Layug — Portfolio

Personal portfolio of Cyrus Josh Layug, a fourth-year BS Information Technology student at the University of the Assumption (Pampanga, Philippines).

**Live site:** https://cyrusjosh-portfolio.vercel.app

## What's inside

| Project | What it is | Try it |
|---|---|---|
| **ParishLink** (capstone, sole developer) | Sacramental appointment, document and walk-in queue system for parishes in the Archdiocese of San Fernando. Expo mobile app + Next.js staff portal on Cloudflare Workers and D1. | [Parishioner app](https://parishlink-app.parishlink-admin.workers.dev) · [Source](https://github.com/xayahn/capstone) |
| **FindIt** | Campus lost-and-found app. React Native + Django REST + PostgreSQL. | `/apps/findit` (in-browser demo with sample data) |
| **ShopStore** | Storefront with cart, server-side checkout totals and order history. React + Express + Prisma + PostgreSQL. | [Live](https://ecommerce-two-omega-63.vercel.app/) |
| **EduForge** | Course workspace for lessons and assignments. React Native + Django, hosted on Render. | `/apps/eduforge` (in-browser demo with sample data) |
| **ElGamal messaging** | Feedback portal that encrypts messages with an administrator's public key. | [Live](https://elgamal3.vercel.app/) |

Certifications: ITS Cloud Computing, ITS Database, ITS Cybersecurity.

## Tech

Next.js (App Router), React 19, TypeScript, Tailwind CSS 4 (base layer) with hand-written CSS, lucide-react icons. Deployed on Vercel.

The FindIt and EduForge demos in `public/apps/` are static web exports of the Expo apps in `demos/`, running on local sample data so visitors can try them without an account.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```
