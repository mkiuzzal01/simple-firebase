# Simple Firebase Authentication

A React and Vite authentication demo integrating Firebase Auth with React Router, Tailwind CSS, and DaisyUI.

## Features
- User registration with password validation (6+ chars, uppercase check, terms consent)
- Profile update and email verification via `sendEmailVerification`
- Email/password sign-in verifying `emailVerified` status
- Password reset email flow (`sendPasswordResetEmail`)

## Routes
- `/` — Home page
- `/About` — About page
- `/Contact` — Contact page
- `/Sign_in` — Sign-in and password reset form
- `/Sign_up` — Registration form with password toggle

## Tech Stack
- React 18, Vite, React Router v6, Firebase Auth v10, Tailwind CSS, DaisyUI

## Run Locally
```bash
npm install
npm run dev
```
