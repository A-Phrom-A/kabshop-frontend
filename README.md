# KabShop 🛍️✨

KabShop is a modern, premium e-commerce platform built with Next.js and Supabase. It features an integrated AI-powered recommender chat system, a comprehensive admin dashboard, and a stunning glassmorphism user interface with interactive fluid backgrounds.

## 🌟 Features

- **Storefront & Catalog:** Browse products with advanced filtering by category and tags.
- **AI Recommender Assistant:** Smart chatbot integration to help users find products, complete with media attachments and sticker support.
- **Admin Dashboard:**
  - Full CRUD operations for Products and Categories.
  - Live chat management separating "AI Recommender" and "Customer Support" conversations.
  - Analytics & Rankings tracking top customers (Whales), net profits, and best-performing products.
- **User Authentication:** Secure signup and login powered by Supabase Auth (with Role-Based Access Control).
- **High-Performance UI:** Beautiful dark mode aesthetics, glassmorphic layout, and dynamic WebGL fluid background.

## 🚀 Tech Stack

- **Frontend:** [Next.js](https://nextjs.org/) (App Router), React, TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/), Lucide Icons
- **Backend & Database:** [Supabase](https://supabase.com/) (PostgreSQL, Auth, Storage)
- **Deployment:** [Vercel](https://vercel.com/)
- **Visuals:** WebGL Fluid Simulation (`webgl-fluid`)

## 📋 Prerequisites

Make sure you have the following installed:
- Node.js (v18 or higher recommended)
- npm, yarn, or pnpm
- A Supabase project

## 🛠️ Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/A-Phrom-A/Kab_Shop.git
   cd Kab_Shop
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env.local` file in the root directory and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the app:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

- `/src/app/` - Next.js page routing.
  - `/admin/` - Admin dashboard, analytics, product management, and support chat.
  - `/auth/` - Authentication pages.
- `/src/components/` - Reusable UI components (buttons, chat widgets, carousels).
- `/src/lib/` - Utility functions (Supabase configuration, hooks).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
