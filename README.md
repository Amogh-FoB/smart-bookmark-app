# 🔖 Smart Bookmark App

A full-stack bookmark manager that allows users to securely save, manage, and access personal bookmarks using Google authentication. Built with modern web technologies and deployed for real-world usage.

🔗 **Live Demo:** https://smart-bookmark-app-five-lac.vercel.app/  
📦 **GitHub Repo:** https://github.com/Amogh-FoB/smart-bookmark-app

---

## ✨ Features

- 🔐 Google OAuth Authentication (Supabase Auth)
- ➕ Add bookmarks (Title + URL)
- 🗑️ Delete bookmarks
- 👤 Private per-user data (Row Level Security)
- ⚡ Real-time sync across tabs
- 🌐 Open links in new tab
- 🎨 Modern responsive UI
- 🚀 Deployed on Vercel

---

## 🛠️ Tech Stack

### Frontend
- Next.js (App Router)
- React
- Tailwind CSS

### Backend / Services
- Supabase
  - Authentication (Google OAuth)
  - PostgreSQL Database
  - Row Level Security
  - Realtime subscriptions

### Deployment
- Vercel

---

## 🔐 Authentication Flow

Users sign in exclusively via Google OAuth.  
Supabase handles authentication securely and returns a session used for all database operations.

---

## 🧠 Database Design

### Table: `bookmarks`

| Column      | Type      | Description                |
|------------|----------|----------------------------|
| id         | UUID     | Primary key                |
| user_id    | UUID     | Linked to auth.users       |
| title      | TEXT     | Bookmark title             |
| url        | TEXT     | Bookmark URL               |
| created_at | TIMESTAMP| Creation time              |

---

## 🔒 Security (Row Level Security)

Bookmarks are private to each user using Supabase RLS policies:

- Users can only read their own bookmarks
- Users can only insert bookmarks with their user ID
- Users can only delete their own bookmarks

---

## ⚡ Real-Time Updates

Supabase Realtime subscriptions allow:

- Instant updates across multiple tabs
- Live UI refresh when bookmarks change

---

## 🚀 Local Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/smart-bookmark-app.git
cd smart-bookmark-app
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_publishable_key
```

### 4️⃣ Run Development Server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## 🌍 Deployment

Deployed using Vercel.

Steps:

1. Push project to GitHub  
2. Import repository into Vercel  
3. Add environment variables  
4. Deploy  

---

## ⚠️ Problems Faced & Solutions

### Problem 1 — Google OAuth Redirect Issues  
**Issue:** Redirect mismatch errors during login  
**Solution:** Added correct callback URL in Google Cloud Console and Supabase Auth settings.

### Problem 2 — Real-Time Updates Not Working  
**Issue:** Bookmarks were not syncing across tabs  
**Solution:** Enabled Supabase Realtime publication for the bookmarks table.

### Problem 3 — URL Opening as Local Route  
**Issue:** Entered URLs without protocol opened as internal routes  
**Solution:** Implemented automatic addition of `https://` for URLs missing protocol.

### Problem 4 — Environment Variables Not Loading  
**Issue:** App failed to connect to Supabase  
**Solution:** Restarted development server after adding `.env.local`.

---

## 🎯 Future Improvements

- Bookmark editing
- Search & filtering
- Folders / categories
- Import/export bookmarks
- Mobile-optimized UI

---

## 👨‍💻 Author

Developed as part of a technical assignment demonstrating full-stack development skills using modern tools.
