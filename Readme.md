# 🌤️ GlowGuide – Weather‑Adaptive Skincare Advisor

GlowGuide is a full‑stack skincare recommendation platform that combines real‑time weather data, air quality, and personal skin profiles to deliver tailored product suggestions, home remedies, and daily routines. It features a sleek neumorphic/glassmorphic UI, an AI‑powered chatbot, and a comprehensive user dashboard.

![GlowGuide Banner](https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400&dpr=2)

## ✨ Key Features

### 🔬 Smart Analysis & Recommendations
- **Live Weather & AQI** – Integrates OpenWeatherMap and air pollution APIs to fetch real‑time temperature, humidity, UV index, and air quality.
- **Personalized Insights** – Combines environmental data with user skin type, concerns, and budget to generate ingredient suggestions, products to avoid, and home remedies.
- **Analysis History** – Stores past analysis snapshots so users can track changes over time.

### 🧴 Product Discovery
- **Curated Product Catalog** – Browse beauty and fragrance products with search and category filters.
- **Smart Filtering** – Products are filtered by skin type compatibility, budget, and recommended ingredients.
- **Save for Later** – Users can save products to a personal wishlist.

### 📋 Skincare Routine
- **Morning & Night Routines** – Step‑by‑step guides with product type recommendations and actionable descriptions.
- **Visual Banners** – Beautiful full‑width banners with morning/evening backgrounds that toggle between routines.

### 🤖 SkinAI – AI Chat Assistant
- **Context‑Aware Conversations** – Answers skincare questions, suggests home remedies, and explains ingredients based on the user's profile and latest analysis.
- **Rule‑Based Intelligence** – Works offline with pattern matching; can be easily upgraded to Gemini/OpenAI.

### 👤 User Profile & Dashboard
- **Editable Profile** – Set skin type, concerns, budget, category, and gender with multi‑select dropdowns and custom options.
- **Collapsible Sidebar** – Neumorphic navigation for seamless access to all sections.
- **Saved Products & Routine** – Quick access to favorite items and daily regimen.

### 🏠 Engaging Home Page
- **Interactive Widgets** – "Did You Know?" rotating tips and a "Glow Streak" gamification tracker.
- **Animated Banners** – Entrance animations and neumorphic hover effects.
- **Home Remedies Section** – Minimalist, editorial‑style display of kitchen‑based skincare fixes.

## 🛠️ Tech Stack

| Frontend | Backend | APIs & Services |
|----------|---------|-----------------|
| React (Vite) | Node.js + Express | OpenWeatherMap |
| Tailwind CSS | MongoDB + Mongoose | Air Pollution API |
| React Router | JSON Web Tokens (JWT) | products |
| Context API | bcryptjs | OpenAI |
| Chart.js (optional) | Node‑cron | |

## 📦 Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
-  API key

##Run command client
cd client
npm install
npm run dev


##Run command server
cd server
npm install
node index.js

