# PDF Library

A simple public PDF library:
- Anyone can browse, view, and download PDFs.
- Users can sign up/sign in.
- The Upload button is shown only when signed in.
- No individual share links and no admin panel.

## Requirements
Node.js 18+, MongoDB, and a Cloudinary account.

## Setup

### 1. Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and fill in MongoDB and Cloudinary credentials.
```bash
npm run dev
```
Backend runs at http://localhost:5000

### 2. Frontend
Open another terminal:
```bash
cd client
npm install
npm run dev
```
Open http://localhost:5173

## Note about upload access
As requested, the frontend hides the Upload button when signed out. The upload API itself is intentionally not protected by authentication. This is a UI-only restriction, not a security boundary: someone who knows the API can still call it directly. Add server-side authentication later if you want uploads genuinely restricted.
