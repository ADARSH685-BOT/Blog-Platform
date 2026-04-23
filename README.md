<div align="center">

# 📝 BlogVerse

### *A Modern React Blogging Platform*

<br/>

![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6.x-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-✓-264de4?style=for-the-badge&logo=css3&logoColor=white)
![LocalStorage](https://img.shields.io/badge/LocalStorage-Persistent-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

<br/>

> **No backend. No database. Just pure React magic. ✨**
> 
> A fully client-side blogging platform where you can write, publish, and engage — all stored right in your browser.

<br/>

</div>

---

## 🌟 Features at a Glance

| Feature | Description |
|---|---|
| 📰 **Create Posts** | Rich post creation with title, author, category, cover image & content |
| 🔍 **Search & Filter** | Real-time search + category filtering across all posts |
| 💬 **Comments** | Leave and read comments on any blog post |
| ❤️ **Like Posts** | Like your favourite posts — likes persist across sessions |
| 🗑️ **Delete Posts** | Remove posts with a beautiful confirmation dialog |
| 📱 **Fully Responsive** | Looks great from 320px mobile to 1440px desktop |
| 💾 **Persistent Data** | Everything saved in localStorage — survives page refresh |
| 🌱 **Seed Data** | 4 sample posts pre-loaded so the app never starts blank |
| ⏱️ **Read Time** | Auto-calculated estimated reading time per post |
| 🗂️ **Sort Posts** | Sort by Newest, Oldest, or Most Commented |

---

## 🖥️ Screenshots

```
┌─────────────────────────────────────────────────┐
│  🏠 Home      ✏️ Write a Post      ℹ️ About      │  ← Sticky Navbar
├─────────────────────────────────────────────────┤
│  🔍 Search posts...          [ Category Filters ]│
│                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │ Post Card│  │ Post Card│  │ Post Card│      │  ← Grid Layout
│  │  ❤️ 12   │  │  ❤️ 7    │  │  ❤️ 3    │      │
│  └──────────┘  └──────────┘  └──────────┘      │
└─────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** `v18+` — [Download here](https://nodejs.org/)
- **npm** `v9+` *(comes with Node.js)*

### Installation & Run

```bash
# 1️⃣  Clone the repository
git clone https://github.com/ADARSH685-BOT/Blog-Platform

# 2️⃣  Navigate into the project
cd blog-platform

# 3️⃣  Install all dependencies
npm install

# 4️⃣  Start the development server
npm run dev
```

🎉 Open your browser and visit **`http://localhost:5173`**

---

## 📁 Project Structure

```
blog-platform/
│
├── 📂 src/
│   ├── 📂 components/
│   │   ├── Navbar.jsx            # Sticky nav with blur backdrop
│   │   ├── PostCard.jsx          # Blog post preview card
│   │   ├── SearchBar.jsx         # Real-time search input
│   │   ├── CategoryFilter.jsx    # Category filter buttons
│   │   ├── CommentForm.jsx       # Add a comment form
│   │   ├── CommentItem.jsx       # Single comment display
│   │   ├── ConfirmDialog.jsx     # Delete confirmation modal
│   │   └── EmptyState.jsx        # Friendly empty state UI
│   │
│   ├── 📂 pages/
│   │   ├── Home.jsx              # Post grid with search & filter
│   │   ├── CreatePost.jsx        # Post creation form
│   │   ├── PostDetail.jsx        # Full post + comments thread
│   │   └── About.jsx             # About page
│   │
│   ├── 📂 hooks/
│   │   └── usePosts.js           # localStorage CRUD custom hook
│   │
│   ├── 📂 utils/
│   │   └── helpers.js            # ID gen, date format, read time, seed data
│   │
│   ├── App.jsx                   # Routes setup
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global design tokens & fonts
│
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| 🎨 Background | `#FAF9F6` (Cream off-white) |
| 🖤 Text | `#1A1A2E` (Deep ink black) |
| 🔴 Accent | `#FF6B6B` (Coral red) |
| 🟠 Secondary | `#F4A261` (Warm amber) |
| 🔤 Heading Font | `Playfair Display` (Serif) |
| 📝 Body Font | `DM Sans` (Sans-serif) |

---

## 📦 Dependencies

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "lucide-react": "latest"
}
```

> **Zero external UI libraries** — all components are custom-built from scratch.

---

## 🗃️ Data Model

All data lives in `localStorage` under the key `"blog_posts"`.

```js
// Post Object
{
  id: "string",              // Auto-generated unique ID
  title: "string",           // Post title (max 100 chars)
  author: "string",          // Author name
  category: "Tech | Lifestyle | Travel | Food | Other",
  coverImage: "string | null", // Optional image URL
  content: "string",         // Full post body
  date: "ISO string",        // Creation timestamp
  readTime: 4,               // Auto-calculated (minutes)
  likes: 0,                  // Like counter
  comments: [
    {
      id: "string",
      name: "string",        // Commenter's name
      text: "string",        // Comment body
      date: "ISO string"
    }
  ]
}
```

---

## 🛣️ Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Grid of all posts with search & filters |
| `/create` | Create Post | New post form |
| `/post/:id` | Post Detail | Full post, likes & comments |
| `/about` | About | Static about page |

---

## ⚙️ Available Scripts

```bash
npm run dev        # Start development server (localhost:5173)
npm run build      # Build for production
npm run preview    # Preview production build locally
```

---

## 💡 How to Use

**Writing a post:**
1. Click **"Write a Post"** in the navbar
2. Fill in the title, your name, category, and content
3. Optionally add a cover image URL
4. Hit **Publish** — your post appears instantly on the home page!

**Engaging with posts:**
1. Click any post card to open the full article
2. Hit ❤️ to like the post
3. Scroll down to the comments section and leave a comment
4. To remove a post, click **Delete** and confirm

---

## 🔮 Future Enhancements

- [ ] 🌙 Dark mode toggle
- [ ] 🏷️ Tags support
- [ ] 📤 Export posts as Markdown
- [ ] 🖼️ Image upload (base64)
- [ ] 📊 Reading progress bar

---

## 👨‍💻 Author

<div align="center">

### **Adarsh Kumar**

*Built with ❤️ using React.js*

[![GitHub](https://img.shields.io/badge/GitHub-@adarshkumar-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/adarshkumar)

</div>

---

<div align="center">

**⭐ If you found this project helpful, give it a star!**

*© 2026 Adarsh Kumar — All rights reserved.*

</div>