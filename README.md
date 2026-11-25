# EmotiSketch Mobile

Mobile app for **EmotiSketch**, a paediatric emotional monitoring system that analyses children's drawings with AI, based on the Malaysian AD-HTP 2025 clinical framework. Built as a Final Year Project at Universiti Tun Hussein Onn Malaysia (UTHM).

Web dashboard and backend: [EmotiSketch-Web](https://github.com/azhaddar/EmotiSketch-Web)

## Features

- Drawing canvas for children, with AI emotion analysis results for each drawing
- Drawing journal, activity history and rewards for children
- Child profiles managed by parents
- Separate screens for parents and therapists
- Parent and therapist messaging
- Therapy session calendar and schedule requests
- Push notifications
- Account features: register, login, forgot password, edit profile and change password

## Tech Stack

- Expo SDK 54, React Native 0.81, React 19, TypeScript
- Expo Router (file-based navigation)
- React Native Skia
- Supabase (authentication, database and storage)
- AI analysis by Anthropic Claude Sonnet 4.6 through Supabase Edge Functions (see [EmotiSketch-Web](https://github.com/azhaddar/EmotiSketch-Web))

## Getting Started

Requirements: Node.js and the Expo Go app (or an Android/iOS emulator).

```bash
git clone https://github.com/azhaddar/EmotiSketch-Mobile.git
cd EmotiSketch-Mobile
npm install
```

Create a `.env` file in the project root:

```
EXPO_PUBLIC_SUPABASE_URL=your-supabase-project-url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Start the app and scan the QR code with Expo Go:

```bash
npx expo start
```

## Project Structure

```
app/          Screens and routes (Expo Router)
components/   Reusable UI components
contexts/     React context providers
hooks/        Custom hooks
lib/          Supabase client and activity logging
constants/    App constants
types/        TypeScript types
utils/        Helper functions
assets/       Images and fonts
```

## Author

Azhad Darwisy Bin Mohd Mastura, Software Engineering, UTHM  
Supervisor: Dr. Siti Hajar Binti Arbain
