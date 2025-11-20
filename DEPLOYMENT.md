# Deployment Guide - 3D Portfolio Website

This guide provides step-by-step instructions for deploying the frontend to Vercel and the backend to Render.

## Prerequisites

- GitHub account
- Vercel account ([signup](https://vercel.com/signup))
- Render account ([signup](https://render.com/register))
- Firebase project with Firestore enabled
- Code pushed to GitHub repository

---

## Part 1: Firebase Setup

### Step 1: Create Firestore Collections

1. Go to Firebase Console → Firestore Database
2. Create the following collections:

#### Collection: `projects`

Add documents for each project:

```json
{
  "id": "savs-tech",
  "title": "SAVS Tech - E-Commerce Website",
  "description": "A full-stack e-commerce platform featuring user authentication, dynamic shopping cart, product browsing, and seamless payment integration.",
  "tech": ["React.js", "Tailwind CSS", "Node.js", "Firebase", "Vite"],
  "features": [
    "User authentication with Firebase Auth",
    "Dynamic shopping cart with real-time updates",
    "Product browsing with search and filters",
    "Responsive design for all devices",
    "Deployed on Vercel for optimal performance"
  ],
  "image": "/projects/savs-tech.jpg",
  "liveUrl": "https://savs-tech.vercel.app",
  "githubUrl": "https://github.com/Raghul799/savs-tech",
  "color": "#0ea5e9",
  "order": 1
}
```

```json
{
  "id": "hostel-food",
  "title": "Hostel Food Management System",
  "description": "A comprehensive web application to manage hostel food services with dual attendance tracking and real-time data synchronization.",
  "tech": ["React.js", "Tailwind CSS", "Node.js", "Firebase", "Firestore"],
  "features": [
    "Dual attendance system for breakfast and dinner",
    "Real-time data storage and retrieval",
    "Firebase authentication for secure access",
    "Admin dashboard for food management",
    "Student interface for meal tracking"
  ],
  "image": "/projects/hostel-food.jpg",
  "liveUrl": "https://hostel-food-system.vercel.app",
  "githubUrl": "https://github.com/Raghul799/hostel-food",
  "color": "#38bdf8",
  "order": 2
}
```

#### Collection: `certifications`

```json
{
  "id": "praskla-bootcamp",
  "title": "PRASKLA Technology Bootcamp / Hackathon",
  "issuer": "PRASKLA Technology",
  "year": 2025,
  "description": "Intensive bootcamp covering modern web development technologies and best practices.",
  "order": 1
}
```

```json
{
  "id": "millet-awareness",
  "title": "Virtual Millet Awareness Program",
  "issuer": "Asia Books of Record",
  "year": 2023,
  "description": "277-hour comprehensive program on millet awareness and sustainable agriculture.",
  "hours": 277,
  "order": 2
}
```

### Step 2: Get Firebase Credentials

**For Frontend:**
1. Project Settings → General → Your apps
2. Click Web icon → Register app
3. Copy config values

**For Backend:**
1. Project Settings → Service Accounts
2. Generate new private key
3. Download JSON file
4. Extract: `project_id`, `private_key`, `client_email`

---

## Part 2: Backend Deployment (Render)

### Step 1: Prepare Backend

1. Ensure `backend/package.json` has:
```json
{
  "type": "module",
  "scripts": {
    "start": "node src/server.js"
  }
}
```

2. Push code to GitHub

### Step 2: Create Web Service on Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `3d-portfolio-backend` (or your choice)
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Region**: Choose closest to your users
   - **Branch**: `main` (or your default branch)
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free (or paid for better performance)

### Step 3: Add Environment Variables

Click **"Environment"** tab and add:

```
PORT=10000
NODE_ENV=production
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nYour_Private_Key_Here\n-----END PRIVATE KEY-----
FIREBASE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
CORS_ORIGIN=https://your-frontend-url.vercel.app
```

**Important Notes:**
- `FIREBASE_PRIVATE_KEY` must include `\n` for line breaks
- `CORS_ORIGIN` will be updated after frontend deployment
- Copy exact values from Firebase service account JSON

### Step 4: Deploy

1. Click **"Create Web Service"**
2. Wait for deployment (5-10 minutes)
3. Copy the backend URL (e.g., `https://3d-portfolio-backend.onrender.com`)

### Step 5: Test Backend

Visit: `https://your-backend-url.onrender.com/health`

Should return:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2025-11-20T..."
}
```

---

## Part 3: Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

1. Update `frontend/.env`:
```env
VITE_API_URL=https://your-backend-url.onrender.com
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

2. Test locally:
```bash
cd frontend
npm run build
npm run preview
```

3. Push to GitHub

### Step 2: Import to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

### Step 3: Add Environment Variables

In **"Environment Variables"** section, add:

```
VITE_API_URL=https://your-backend-url.onrender.com
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Tip**: Select "Production", "Preview", and "Development" for all variables

### Step 4: Deploy

1. Click **"Deploy"**
2. Wait for deployment (2-5 minutes)
3. Copy the production URL (e.g., `https://raghulns.vercel.app`)

---

## Part 4: Update CORS Origin

### Step 1: Update Backend Environment

1. Go back to Render dashboard
2. Open your backend service
3. Go to **"Environment"** tab
4. Update `CORS_ORIGIN`:
```
CORS_ORIGIN=https://your-frontend-url.vercel.app
```

5. Save changes
6. Backend will automatically redeploy

---

## Part 5: Verification

### Test Checklist

1. **Frontend Loads**
   - Visit your Vercel URL
   - Loading screen appears
   - 3D scene renders
   - All sections visible

2. **3D Animations Work**
   - Hero 3D text animates
   - Orbit controls functional
   - Bloom effects visible

3. **Navigation**
   - Navbar links scroll smoothly
   - Mobile menu works
   - Dark/light mode toggles

4. **Projects Section**
   - 3D cards flip on click
   - Links open correctly

5. **Contact Form**
   - Fill out form
   - Submit successfully
   - Check Firestore for submission

6. **Responsive Design**
   - Test on mobile (DevTools)
   - Test on tablet
   - Test on desktop

### Common Issues

**Issue**: 3D scene not loading
- **Fix**: Check browser console for errors
- **Fix**: Ensure Three.js dependencies installed

**Issue**: Contact form fails
- **Fix**: Check backend URL in frontend env
- **Fix**: Verify CORS_ORIGIN in backend
- **Fix**: Check Firestore permissions

**Issue**: Firebase errors
- **Fix**: Verify all Firebase env variables
- **Fix**: Check Firebase project is active
- **Fix**: Ensure Firestore is enabled

---

## Part 6: Custom Domain (Optional)

### Vercel Custom Domain

1. Go to Vercel project settings
2. Click **"Domains"**
3. Add your domain
4. Update DNS records as instructed
5. Wait for SSL certificate (automatic)

### Render Custom Domain

1. Go to Render service settings
2. Click **"Custom Domains"**
3. Add your domain
4. Update DNS records
5. Wait for SSL certificate

---

## Part 7: Monitoring & Maintenance

### Vercel Analytics

1. Enable Vercel Analytics in project settings
2. Monitor page views, performance

### Render Logs

1. View logs in Render dashboard
2. Monitor API requests
3. Check for errors

### Firebase Usage

1. Monitor Firestore reads/writes
2. Check authentication usage
3. Review storage usage

---

## Continuous Deployment

Both Vercel and Render support automatic deployments:

1. Push to GitHub `main` branch
2. Vercel auto-deploys frontend
3. Render auto-deploys backend
4. Changes live in 2-5 minutes

---

## Support

If you encounter issues:

1. Check deployment logs on Vercel/Render
2. Verify all environment variables
3. Test backend health endpoint
4. Check Firebase console for errors
5. Review browser console for frontend errors

---

## Success! 🎉

Your 3D portfolio is now live and accessible worldwide!

- Frontend: `https://your-site.vercel.app`
- Backend: `https://your-backend.onrender.com`

Share your portfolio and showcase your work!
