# Quick Start Guide

Get your 3D portfolio running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- Firebase account (free tier)
- Git installed

## Step 1: Install Dependencies (2 minutes)

Open two terminals:

**Terminal 1 - Frontend:**
```bash
cd "e:\Project Folders\3D Portfolio\frontend"
npm install
```

**Terminal 2 - Backend:**
```bash
cd "e:\Project Folders\3D Portfolio\backend"
npm install
```

## Step 2: Firebase Setup (2 minutes)

### Create Firebase Project

1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Name it "3d-portfolio" (or your choice)
4. Disable Google Analytics (optional)
5. Click "Create project"

### Enable Firestore

1. In Firebase Console, click "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode"
4. Select your region
5. Click "Enable"

### Get Frontend Config

1. Click gear icon → Project settings
2. Scroll to "Your apps" → Click Web icon (</> )
3. Register app (name: "3D Portfolio")
4. Copy the config object

### Get Backend Config

1. Project settings → Service accounts
2. Click "Generate new private key"
3. Download JSON file
4. Keep it safe!

## Step 3: Configure Environment Variables (1 minute)

### Frontend

Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### Backend

Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour_Key_Here\n-----END PRIVATE KEY-----"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
CORS_ORIGIN=http://localhost:5173
```

**Tip**: Get these values from the downloaded JSON file:
- `project_id` → `FIREBASE_PROJECT_ID`
- `private_key` → `FIREBASE_PRIVATE_KEY` (keep the quotes and \n)
- `client_email` → `FIREBASE_CLIENT_EMAIL`

## Step 4: Seed Firebase Data (Optional but Recommended)

In Firebase Console → Firestore Database:

### Add Projects Collection

Click "Start collection" → Name: `projects`

**Document 1:**
```
Document ID: savs-tech

Fields:
- title (string): "SAVS Tech - E-Commerce Website"
- description (string): "A full-stack e-commerce platform..."
- tech (array): ["React.js", "Tailwind CSS", "Node.js", "Firebase", "Vite"]
- features (array): ["User authentication...", "Dynamic cart...", ...]
- liveUrl (string): "https://savs-tech.vercel.app"
- githubUrl (string): "https://github.com/Raghul799/savs-tech"
- color (string): "#0ea5e9"
- order (number): 1
```

**Document 2:**
```
Document ID: hostel-food

Fields:
- title (string): "Hostel Food Management System"
- description (string): "A comprehensive web application..."
- tech (array): ["React.js", "Tailwind CSS", "Node.js", "Firebase"]
- features (array): ["Dual attendance...", "Real-time data...", ...]
- liveUrl (string): "https://hostel-food-system.vercel.app"
- githubUrl (string): "https://github.com/Raghul799/hostel-food"
- color (string): "#38bdf8"
- order (number): 2
```

### Add Certifications Collection

Click "Start collection" → Name: `certifications`

**Document 1:**
```
Document ID: praskla-bootcamp

Fields:
- title (string): "PRASKLA Technology Bootcamp / Hackathon"
- issuer (string): "PRASKLA Technology"
- year (number): 2025
- description (string): "Intensive bootcamp covering modern web development..."
- order (number): 1
```

**Document 2:**
```
Document ID: millet-awareness

Fields:
- title (string): "Virtual Millet Awareness Program"
- issuer (string): "Asia Books of Record"
- year (number): 2023
- description (string): "277-hour comprehensive program..."
- hours (number): 277
- order (number): 2
```

## Step 5: Run the Application! 🚀

**Terminal 1 - Backend:**
```bash
cd "e:\Project Folders\3D Portfolio\backend"
npm run dev
```

Wait for: `🚀 Server running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd "e:\Project Folders\3D Portfolio\frontend"
npm run dev
```

Wait for: `Local: http://localhost:5173/`

## Step 6: Open in Browser

Visit: **http://localhost:5173**

You should see:
1. ✅ Loading screen (0-100%)
2. ✅ 3D animated hero section
3. ✅ All sections loading smoothly
4. ✅ Dark/light mode toggle working
5. ✅ Custom cursor following mouse

## Troubleshooting

### Frontend won't start
- Check if port 5173 is available
- Run `npm install` again
- Clear cache: `npm cache clean --force`

### Backend won't start
- Check if port 5000 is available
- Verify `.env` file exists and has correct values
- Check Firebase private key has proper line breaks (\n)

### 3D scene not loading
- Check browser console for errors
- Ensure Three.js dependencies installed
- Try Chrome (best WebGL support)

### Contact form fails
- Check backend is running
- Verify `VITE_API_URL` in frontend `.env`
- Check `CORS_ORIGIN` in backend `.env`

### Firebase errors
- Verify all env variables are correct
- Check Firebase project is active
- Ensure Firestore is enabled

## Next Steps

1. ✅ Test all features locally
2. ✅ Customize content in `frontend/src/utils/constants.js`
3. ✅ Add your own projects to Firebase
4. ✅ Test contact form
5. ✅ Deploy to production (see DEPLOYMENT.md)

## Need Help?

- Check [README.md](README.md) for detailed documentation
- See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment guide
- Review [walkthrough.md](.gemini/antigravity/brain/.../walkthrough.md) for feature details

---

**Enjoy your stunning 3D portfolio! 🎉**
