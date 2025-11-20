# 3D Portfolio Website - Raghul N S

A stunning, production-ready 3D animated portfolio website built with React, Three.js, GSAP, and Node.js.

## 🌟 Features

- **3D Hero Section** - Interactive Three.js scene with floating 3D name, orbit controls, bloom, and depth-of-field effects
- **Smooth Animations** - GSAP-powered entrance animations and scroll-triggered effects
- **3D Project Cards** - Interactive flipping cards with project details
- **Animated Skills** - Progress bars with scroll-triggered animations
- **Dark/Light Mode** - Seamless theme switching with localStorage persistence
- **Custom Cursor** - 3D cursor follower with interactive hover effects
- **Parallax Scrolling** - Multi-layer parallax effects for depth
- **Responsive Design** - Fully responsive across all devices
- **Contact Form** - Integrated with backend API and Firebase
- **SEO Optimized** - Meta tags, Open Graph, and Twitter Cards

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite 5
- Three.js + @react-three/fiber + @react-three/drei
- GSAP 3 + ScrollTrigger
- TailwindCSS 3
- Axios

### Backend
- Node.js + Express
- Firebase Admin SDK
- Firestore Database
- Express Validator
- Rate Limiting & Security Middleware

## 📁 Project Structure

```
3D Portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Hero/
│   │   │   ├── About/
│   │   │   ├── Skills/
│   │   │   ├── Projects/
│   │   │   ├── Certifications/
│   │   │   ├── Contact/
│   │   │   ├── Layout/
│   │   │   └── Shared/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── services/
│   │   ├── utils/
│   │   └── index.css
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── backend/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── routes/
    │   └── server.js
    ├── package.json
    └── .env.example
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Firebase project created
- Git installed

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your Firebase credentials:
```env
VITE_API_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_PROJECT_ID=your_project_id
# ... other Firebase config
```

5. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your Firebase Admin SDK credentials:
```env
PORT=5000
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
CORS_ORIGIN=http://localhost:5173
```

5. Start development server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

## 🔥 Firebase Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Firestore Database
4. Enable Authentication (Email/Password)

### 2. Get Firebase Config (Frontend)
1. Go to Project Settings > General
2. Scroll to "Your apps" section
3. Click "Web" icon to add a web app
4. Copy the config object to your frontend `.env`

### 3. Get Firebase Admin SDK (Backend)
1. Go to Project Settings > Service Accounts
2. Click "Generate new private key"
3. Download the JSON file
4. Extract values to backend `.env`:
   - `project_id` → `FIREBASE_PROJECT_ID`
   - `private_key` → `FIREBASE_PRIVATE_KEY`
   - `client_email` → `FIREBASE_CLIENT_EMAIL`

### 4. Firestore Collections

Create these collections in Firestore:

**projects** collection:
```json
{
  "id": "savs-tech",
  "title": "SAVS Tech - E-Commerce Website",
  "description": "Full-stack e-commerce platform...",
  "tech": ["React.js", "Tailwind", "Node.js", "Firebase"],
  "features": [...],
  "liveUrl": "https://savs-tech.vercel.app",
  "githubUrl": "https://github.com/Raghul799/savs-tech",
  "color": "#0ea5e9",
  "order": 1
}
```

**certifications** collection:
```json
{
  "id": "praskla-bootcamp",
  "title": "PRASKLA Technology Bootcamp",
  "issuer": "PRASKLA Technology",
  "year": 2025,
  "description": "...",
  "order": 1
}
```

**contact_submissions** collection will be auto-created when users submit the contact form.

## 📦 Deployment

### Frontend Deployment (Vercel)

1. Push code to GitHub repository

2. Go to [Vercel](https://vercel.com/)

3. Import your repository

4. Configure build settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Add environment variables in Vercel dashboard:
   - `VITE_API_URL` - Your backend URL (e.g., `https://your-backend.onrender.com`)
   - All Firebase config variables

6. Deploy!

### Backend Deployment (Render)

1. Go to [Render](https://render.com/)

2. Create new Web Service

3. Connect your GitHub repository

4. Configure:
   - **Name**: `3d-portfolio-backend`
   - **Root Directory**: `backend`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

5. Add environment variables:
   - `PORT` - 10000 (Render default)
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_PRIVATE_KEY`
   - `FIREBASE_CLIENT_EMAIL`
   - `CORS_ORIGIN` - Your Vercel frontend URL
   - `NODE_ENV` - production

6. Deploy!

### Post-Deployment

1. Update frontend `.env` with production backend URL
2. Redeploy frontend on Vercel
3. Test all features:
   - 3D animations
   - Contact form
   - Dark/light mode
   - Responsive design

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to change the color scheme:
```js
colors: {
  primary: {
    500: '#0ea5e9', // Change this
    // ...
  }
}
```

### Content
Update `src/utils/constants.js` with your information:
- Personal info
- Skills
- Projects
- Certifications

### 3D Scene
Modify `src/components/Hero/Hero3D.jsx` to customize:
- Text content
- Colors
- Animations
- Effects

## 📝 Scripts

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend
```bash
npm start        # Start production server
npm run dev      # Start development server with nodemon
```

## 🔒 Security Features

- Helmet.js for security headers
- CORS configuration
- Rate limiting (100 requests/15min for API, 5/hour for contact form)
- Input validation with express-validator
- Environment variable protection

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

MIT License - feel free to use this project for your own portfolio!

## 👤 Author

**Raghul N S**
- LinkedIn: [Raghul N S](https://www.linkedin.com/in/raghul-n-s-2044b128b/)
- GitHub: [@Raghul799](https://github.com/Raghul799)
- Email: raghulpravec799@gmail.com

## 🙏 Acknowledgments

- Three.js community
- GSAP team
- React Three Fiber contributors
- TailwindCSS team

---

Built with ❤️ by Raghul N S
