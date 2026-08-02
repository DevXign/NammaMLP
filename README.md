<div align="center">
  <img src="https://raw.githubusercontent.com/DevXign/NammaMLP/main/docs/logo.png" alt="NammaMLP Logo" width="200"/>
  <h1>NammaMLP - Hyperlocal Super Platform</h1>
  <p><strong>The Ultimate Multi-Vendor Ecosystem for Mahalingapura</strong></p>
  
  [![React](https://img.shields.io/badge/React-18-blue.svg?style=flat-square&logo=react)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-4-purple.svg?style=flat-square&logo=vite)](https://vitejs.dev/)
  [![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38B2AC.svg?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
  [![Firebase](https://img.shields.io/badge/Firebase-v10-FFCA28.svg?style=flat-square&logo=firebase)](https://firebase.google.com/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
</div>

---

## 🌟 Overview

**NammaMLP** is a state-of-the-art, high-performance hyperlocal super application designed exclusively for Mahalingapura. Built with a modern monolithic-repo structure (Monorepo), it seamlessly connects customers, merchants, delivery riders, and administrators into a single, cohesive, real-time ecosystem.

Whether it's food delivery, grocery shopping, fashion, electronics, or local services, NammaMLP brings the entire city's commerce to your fingertips with enterprise-grade speed and reliability.

## 🚀 Key Applications (Monorepo)

This repository contains multiple integrated applications, all built on a unified foundation:

- 📱 **Customer Web App:** A sleek, responsive, and ultra-fast storefront for end-users to browse, order, and track deliveries in real-time.
- 🏪 **Merchant App:** A dedicated portal for local businesses to manage their menus, inventory, incoming orders, and promotions effortlessly.
- 🛵 **Delivery App:** A streamlined application for rider partners featuring real-time map routing, earnings tracking, and order assignment.
- 🛡️ **Admin Portal:** A powerful, God-mode command center for platform administrators to monitor system health, moderate users, manage payouts, and control platform-wide settings.

## ⚡ Tech Stack & Architecture

- **Frontend:** React 18, Vite, TypeScript
- **Styling:** TailwindCSS, Framer Motion (for buttery-smooth micro-interactions)
- **State Management:** Zustand
- **Backend & Database:** Firebase (Firestore, Cloud Functions, Authentication, Cloud Storage)
- **Icons & UI:** Lucide React, Custom SVG sets

## 🎯 Core Features

- **Real-Time Order Tracking:** Live WebSocket updates from merchant acceptance to doorstep delivery.
- **Dynamic System Health:** Live monitoring of Firebase quotas, CDN bandwidth, and API usage.
- **Pay-as-you-go Ready:** Seamlessly integrated with scalable cloud infrastructure.
- **Multi-Tenant Architecture:** Scalable data structures supporting thousands of concurrent users and merchants.
- **Smart Cart System:** Advanced cart logic handling multiple item variations, add-ons, and dynamic pricing.

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Firebase CLI (`npm install -g firebase-tools`)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/DevXign/NammaMLP.git
   cd NammaMLP
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   *(This will automatically install dependencies for all workspace apps)*

3. **Set up Environment Variables:**
   - Create a `.env` file in the root of the apps you wish to run.
   - Add your Firebase configuration keys (see `.env.example`).

4. **Run Development Servers:**
   ```bash
   # Run the Customer App
   npm run dev --workspace=apps/customer-web

   # Run the Admin Portal
   npm run dev --workspace=apps/admin-web

   # Run the Merchant App
   npm run dev --workspace=apps/merchant-app
   ```

## 📜 License

This project is proprietary and confidential. Unauthorized copying of this file, via any medium, is strictly prohibited.

---
<div align="center">
  <i>Built with passion for Mahalingapura ❤️</i>
</div>
