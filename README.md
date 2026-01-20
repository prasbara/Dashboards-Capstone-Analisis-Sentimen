# 🎯📊 Sentiment Analysis Dashboard - Pemkot Semarang

<div align="center">

<!-- Status Badges -->
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge&logo=github&logoColor=white)
![Version](https://img.shields.io/badge/Version-2.0.0-blue?style=for-the-badge&logo=semantic-release)
![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)

<!-- Tech Stack Badges -->
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)

<!-- Feature Badges -->
![AI Powered](https://img.shields.io/badge/AI-Multi%20Provider-FF6B6B?style=flat-square)
![Charts](https://img.shields.io/badge/Charts-Recharts-22c55e?style=flat-square)
![CSV Support](https://img.shields.io/badge/CSV-3%20Formats-8B5CF6?style=flat-square)

---

### ✨ Dashboard Analisis Sentimen Komentar Instagram @pemkotsemarang ✨

**Powered by Advanced AI & Interactive Visualizations**

---

### 🔗 Quick Navigation
[🚀 Quick Start](#-quick-start) • [✨ Features](#-key-features) • [🤖 AI Analysis](#-ai-analysis) • [📚 Documentation](#-documentation) • [👥 Contributors](#-contributors)

---

</div>

## 🎯 Overview

> 🌟 **Dashboard web frontend interaktif** untuk analisis sentimen komentar Instagram @pemkotsemarang dengan AI-powered analysis, visualisasi data komprehensif, dan design modern tema cityscape Semarang.

<div align="center">

```
┌──────────────────────────────────────────┐
│  📊 INTERACTIVE SENTIMENT ANALYZER 📊   │
│                                          │
│  ✨ Real-time Analytics                 │
│  🤖 AI-Powered Insights                 │
│  🎨 Modern Design Interface              │
│  📱 Responsive & Mobile Ready            │
└──────────────────────────────────────────┘
```

</div>

### ✨ Key Features

#### 📊 Visualisasi Data Lengkap
- ✅ **Stats Cards** - Total komentar, sentimen positif/negatif/netral dengan animasi
- 📈 **Sentiment Trend Chart** - Line chart tren sentimen dengan smooth animations
- 🥧 **Sentiment Distribution** - Pie chart interaktif distribusi sentimen
- ☁️ **Keyword Cloud** - Word cloud kata kunci populer dengan hover effects
- 📋 **Comments Table** - Tabel advanced dengan filter, search, sort, pagination

#### 🤖 AI Analysis (Auto-Fallback System)
```
🟢 Primary     → Gemini 1.5 Flash
🟡 Fallback #1 → Llama 3.3 70B (Groq)
🔵 Fallback #2 → GPT-4o Mini (OpenAI)
```
- 📊 Ringkasan sentimen keseluruhan
- 📈 Trend & analisis pola
- 🎯 Insight utama (3-5 poin)
- ⚠️ Area perhatian & masalah
- 💡 Rekomendasi aksi konkret (3-5 langkah)
- 🌟 Highlights positif

#### 🎨 Design Modern & Interaktif
- ✨ **Clean Interface** - UI modern dengan gradient maroon
- 🏙️ **Semarang Themed** - Background cityscape Semarang
- 🎭 **Hero Header** - Gradient header dengan animasi
- 🏛️ **Tugu Muda Image** - Hero image dengan overlay effects
- 📱 **Fully Responsive** - Optimal di semua ukuran layar
- ⚡ **Smooth Animations** - Framer Motion untuk transitions

#### 📁 CSV Upload (Smart Import)
- 📤 Upload 3 jenis CSV: Comments, Trend, Keywords
- 🎯 Drag & drop atau click to browse
- ⚡ Instant parsing & real-time visualization
- 📚 Contoh CSV di `/public/examples/`
- ✔️ Format validation & error handling

---

## 🛠️ Tech Stack & Dependencies

<div align="center">

| Category | Technologies |
|----------|---|
| **Frontend Framework** | ![React 18](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white) ![TypeScript 5](https://img.shields.io/badge/TypeScript-5.0+-3178C6?logo=typescript&logoColor=white) |
| **Styling** | ![Tailwind CSS 4](https://img.shields.io/badge/Tailwind-4.0-06B6D4?logo=tailwind-css&logoColor=white) ![PostCSS](https://img.shields.io/badge/PostCSS-8-DD3A0A?logo=postcss&logoColor=white) |
| **Charts & Viz** | ![Recharts](https://img.shields.io/badge/Recharts-Latest-8884d8?logo=javascript&logoColor=white) ![Lucide Icons](https://img.shields.io/badge/Lucide-Icons-FF6B6B?logo=javascript) |
| **Animation** | ![Framer Motion](https://img.shields.io/badge/Framer-Motion-0055FF?logo=framer&logoColor=white) |
| **Notifications** | ![Sonner Toast](https://img.shields.io/badge/Sonner-Toast-000000?logo=javascript) |
| **Build Tools** | ![Vite 5](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite&logoColor=white) |
| **AI Providers** | ![Gemini](https://img.shields.io/badge/Google-Gemini-4285F4?logo=google&logoColor=white) ![Groq](https://img.shields.io/badge/Groq-API-FF6B6B) ![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-412991?logo=openai&logoColor=white) |

</div>

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm (recommended) atau npm

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Aplikasi akan berjalan di `http://localhost:5173`

### Production Build

```bash
# Build untuk production
pnpm build

# Preview production build
pnpm preview
```

---

## 📁 CSV Format

Dashboard mendukung 3 jenis file CSV:

### 1. Comments CSV (`comments.csv`)
```csv
username,comment,sentiment,timestamp
user1,Bagus sekali programnya!,positive,2024-01-15 10:30:00
user2,Kurang memuaskan,negative,2024-01-15 11:00:00
```

**Kolom:**
- `username`: Username Instagram
- `comment`: Isi komentar
- `sentiment`: `positive`, `negative`, atau `neutral`
- `timestamp`: Format `YYYY-MM-DD HH:mm:ss`

### 2. Trend CSV (`trend.csv`)
```csv
date,positive,negative,neutral
2024-01-15,25,5,10
2024-01-16,30,3,12
```

**Kolom:**
- `date`: Format `YYYY-MM-DD`
- `positive`: Jumlah sentimen positif
- `negative`: Jumlah sentimen negatif
- `neutral`: Jumlah sentimen netral

### 3. Keywords CSV (`keywords.csv`)
```csv
text,value,sentiment
pelayanan,45,positive
bagus,38,positive
lambat,12,negative
```

**Kolom:**
- `text`: Kata kunci
- `value`: Frekuensi kemunculan
- `sentiment`: `positive`, `negative`, atau `neutral`

### Contoh File

File contoh tersedia di folder `/public/examples/`:
- `comments.csv`
- `trend.csv`
- `keywords.csv`

---

## 🤖 AI Analysis

### Auto-Fallback System

AI Analysis menggunakan sistem auto-fallback untuk memastikan availability tinggi:

```
1. Try Gemini 1.5 Flash
   ├─ Success → Return result
   └─ Failed → Try #2

2. Try Llama 3.3 70B (Groq)
   ├─ Success → Return result
   └─ Failed → Try #3

3. Try GPT-4o Mini (OpenAI)
   ├─ Success → Return result
   └─ Failed → Show error
```

### Analisis Meliputi:

1. **📊 Ringkasan Sentimen Keseluruhan**
2. **📈 Trend & Pola**
3. **🎯 Insight Utama** (3-5 poin)
4. **⚠️ Area Perhatian**
5. **💡 Rekomendasi Aksi** (3-5 langkah konkret)
6. **🌟 Highlights Positif**

### Setup API Keys

Edit file `/src/app/services/aiService.ts`:

```typescript
const API_KEYS = {
  gemini: 'YOUR_GEMINI_API_KEY',
  groq: 'YOUR_GROQ_API_KEY',
  openai: 'YOUR_OPENAI_API_KEY',
};
```

> ⚠️ **Production Note**: Dalam production, API keys harus disimpan di environment variables, bukan hardcoded!

---

## 📂 Project Structure

```
sentiment-dashboard/
├── public/
│   └── examples/          # Contoh file CSV
│       ├── comments.csv
│       ├── trend.csv
│       └── keywords.csv
│
├── src/
│   ├── app/
│   │   ├── App.tsx                           # Main component
│   │   ├── components/                       # React components
│   │   │   ├── dashboard-header.tsx          # Header dengan logo & buttons
│   │   │   ├── stats-cards.tsx               # 4 kartu statistik
│   │   │   ├── sentiment-trend-chart.tsx     # Line chart tren
│   │   │   ├── sentiment-distribution-chart.tsx  # Pie chart distribusi
│   │   │   ├── keyword-cloud.tsx             # Word cloud
│   │   │   ├── comments-table.tsx            # Tabel komentar
│   │   │   ├── csv-upload-modal.tsx          # Modal upload CSV
│   │   │   └── ai-analysis-modal.tsx         # Modal AI analysis
│   │   │
│   │   ├── services/
│   │   │   └── aiService.ts                  # AI service dengan auto-fallback
│   │   │
│   │   └── utils/
│   │       └── csvParser.ts                  # CSV parsing utilities
│   │
│   └── styles/
│       ├── index.css        # Global styles
│       ├── tailwind.css     # Tailwind imports
│       └── theme.css        # Theme variables
│
├── package.json
├── vite.config.ts
└── README.md
```

---

## 🎨 Design System

### Colors

- **Primary (Maroon)**: `#7C1823` - Header, accents
- **Secondary**: `#B91C1C` - Negative sentiment
- **Success**: `#059669` - Positive sentiment
- **Warning**: `#D97706` - Neutral sentiment
- **Background**: Gradient `gray-50` to `gray-200`
- **Cards**: White dengan shadow

### Typography

- **Headers**: Bold, gradient maroon
- **Body**: Inter font family
- **Data**: Monospace untuk angka

---

## 🔧 Development

### Available Scripts

```bash
# Development
pnpm dev              # Start dev server (http://localhost:5173)
pnpm build            # Build for production
pnpm preview          # Preview production build

# Linting & Type Checking
pnpm lint             # Run ESLint
pnpm type-check       # TypeScript type checking
```

### Adding New Features

1. **Component baru**: Tambahkan di `/src/app/components/`
2. **Service baru**: Tambahkan di `/src/app/services/`
3. **Utility baru**: Tambahkan di `/src/app/utils/`
4. **Styling**: Gunakan Tailwind CSS classes

---

## 📖 Documentation

- **CSV Format**: Lihat contoh di `/public/examples/`
- **Component API**: Lihat JSDoc di masing-masing component
- **Type Definitions**: Lihat `/src/app/utils/csvParser.ts`

---

## 🐛 Troubleshooting

### CSV Upload Error

**Problem**: File CSV gagal di-parse

**Solution**:
- Pastikan format CSV sesuai dengan spec (lihat [CSV Format](#-csv-format))
- Cek encoding file (harus UTF-8)
- Pastikan delimiter adalah koma (`,`)
- Lihat console browser untuk error detail

### AI Analysis Error

**Problem**: Semua AI provider gagal

**Solution**:
- Cek API keys di `/src/app/services/aiService.ts`
- Pastikan ada koneksi internet
- Cek console untuk error detail dari masing-masing provider
- Verifikasi API keys masih valid (tidak expired/limited)

### Visualization Not Showing

**Problem**: Chart atau table kosong

**Solution**:
- Upload file CSV terlebih dahulu
- Pastikan format CSV benar
- Cek console browser untuk error parsing

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
pnpm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build command
pnpm build

# Publish directory
dist
```

### Manual Deployment

```bash
# Build
pnpm build

# Copy dist/ folder ke web server
```

---

## 👥 Contributors

<div align="center">

### 🎨 Development Team

| Role | Name | GitHub | Expertise |
|------|------|--------|-----------|
| 🎨 **Frontend Design** | **prasabara** | [@prasabara](https://github.com/prasabara) | UI/UX Design, Visual Design System |
| 💻 **Frontend Development** | **AldenGittoHubbo** | [@AldenGittoHubbo](https://github.com/AldenGittoHubbo) | React Components, TypeScript |
| ⚡ **Frontend Engineer** | **fauzanhabib37-coder** | [@fauzanhabib37-coder](https://github.com/fauzanhabib37-coder) | Performance, Optimization |

---

### 🌟 Team Highlights

<table>
<tr>
<td align="center" width="33%">

**prasabara** 🎨

```
Frontend Design & UI/UX
├─ Visual Design System
├─ Color Palette & Theme
├─ Component Design
└─ Responsive Layouts
```

</td>
<td align="center" width="33%">

**AldenGittoHubbo** 💻

```
Frontend Development
├─ React Architecture
├─ TypeScript Implementation
├─ Component Development
└─ State Management
```

</td>
<td align="center" width="33%">

**fauzanhabib37-coder** ⚡

```
Performance & Optimization
├─ Code Optimization
├─ Bundle Size Control
├─ Animation Smoothness
└─ Loading Performance
```

</td>
</tr>
</table>

</div>

---

## 📧 Support & Contact

<div align="center">

**Pemerintah Kota Semarang** 🏛️

| Channel | Info |
|---------|------|
| 📧 **Email** | admin@pemkotsemarang.go.id |
| 📱 **Instagram** | [@pemkotsemarang](https://instagram.com/pemkotsemarang) |
| 🌐 **Website** | www.semarangkota.go.id |

</div>

---

## 📝 License

<div align="center">

```
╔════════════════════════════════════════════╗
║  PROPRIETARY SOFTWARE LICENSE              ║
║  © 2026 Pemerintah Kota Semarang          ║
║                                            ║
║  Unauthorized copying, distribution,       ║
║  or use is strictly prohibited.            ║
╚════════════════════════════════════════════╝
```

**Licensed Under**: Proprietary License  
**License Status**: ✅ Active  
**Violators**: 🚫 Subject to Legal Action

</div>

---

## 🎉 Footer

<div align="center">

### ✨ Built with Passion for Kota Semarang ✨

```
╔════════════════════════════════════════════╗
║                                            ║
║  🎨 Modern Design                          ║
║  📊 Advanced Visualizations               ║
║  🤖 AI-Powered Intelligence                ║
║  ⚡ High Performance                       ║
║  🎯 User-Centric Interface                 ║
║                                            ║
║  Made with ❤️ by Creative Developers      ║
║                                            ║
╚════════════════════════════════════════════╝
```

---

<div align="center">

![Stars](https://img.shields.io/github/stars/pemkotsemarang/sentiment-dashboard?style=social)
![Forks](https://img.shields.io/github/forks/pemkotsemarang/sentiment-dashboard?style=social)
![Watchers](https://img.shields.io/github/watchers/pemkotsemarang/sentiment-dashboard?style=social)

### 👨‍💻 Happy Coding! 👩‍💻

*Last Updated: January 2026*

</div>
