# 📊 Sentiment Analysis Dashboard - Pemkot Semarang

<div align="center">

![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-blue)
![License](https://img.shields.io/badge/License-Proprietary-red)

**Dashboard Analisis Sentimen Komentar Instagram @pemkotsemarang**

[🚀 Quick Start](#-quick-start) • [📚 Features](#-features) • [🤖 AI Analysis](#-ai-analysis) • [📖 Documentation](#-documentation)

</div>

---

## 🎯 Overview

Dashboard web frontend interaktif untuk analisis sentimen komentar Instagram @pemkotsemarang. Dilengkapi dengan visualisasi data komprehensif, AI-powered analysis dengan auto-fallback system, dan design modern dengan tema cityscape Semarang.

### ✨ Key Features

- **📊 Visualisasi Data Lengkap**
  - Stats Cards (Total komentar, sentimen positif/negatif/netral)
  - Sentiment Trend Chart (Line chart tren sentimen)
  - Sentiment Distribution Chart (Pie chart distribusi)
  - Keyword Cloud (Word cloud kata kunci populer)
  - Comments Table (Tabel komentar dengan filter, search, sort, pagination)

- **🤖 AI Analysis** (Auto-Fallback System)
  - Gemini 1.5 Flash (Primary)
  - Llama 3.3 70B via Groq (Fallback #1)
  - GPT-4o Mini via OpenAI (Fallback #2)
  - Analisis mendalam: insight, trend, rekomendasi aksi

- **🎨 Design Modern**
  - Clean & modern interface
  - Background cityscape Semarang
  - Hero header dengan gradient merah maroon
  - White cards dengan shadow
  - Hero image Tugu Muda dengan overlay maroon
  - Responsive design

- **📁 CSV Upload**
  - Upload 3 jenis CSV: Comments, Trend, Keywords
  - Drag & drop atau click to browse
  - Instant parsing & visualization
  - Contoh CSV tersedia di `/public/examples/`

---

## 🛠️ Tech Stack

- **React 18** dengan TypeScript
- **Tailwind CSS 4** untuk styling
- **Recharts** untuk visualisasi data
- **Motion (Framer Motion)** untuk animasi
- **Sonner** untuk toast notifications
- **Vite** untuk build tooling
- **Lucide React** untuk icons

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

## 📝 License

**Proprietary Software** - © 2026 Pemerintah Kota Semarang

Unauthorized copying, distribution, or use is strictly prohibited.

---

## 👥 Support

**Pemerintah Kota Semarang**

- Email: admin@pemkotsemarang.go.id
- Instagram: [@pemkotsemarang](https://instagram.com/pemkotsemarang)

---

<div align="center">

**Built with ❤️ for Kota Semarang**

🎨 **Modern Design** | 📊 **Data Visualization** | 🤖 **AI-Powered**

</div>
