# AquaCalc AI 🌊

**Created by Yashuu**

AquaCalc AI is a professional, full-stack water quality calculator and history tracker. Built for aquaculture operations, lab setups, and aquarium enthusiasts who need precise alkalinity and salinity measurements backed by a cloud-persisted history and modern, highly responsive design.

---

## 🌟 Features

- **🧪 Alkalinity Calculator**: Calculates total alkalinity (in mg/L as CaCO₃) based on a titration sample volume, titrant volume, and titrant normality. It provides instant graphical and color-coded feedback on the water's buffering capacity.
- **🌊 Salinity Calculator**: Utilizes the practical Salt Mass / Volume method to determine salinity (in parts per thousand - ppt). Helpful for lab prep and adjusting salinity for aquaculture setups.
- **☁️ Cloud Persistence**: Fully backed by Supabase. Every calculation you make is securely saved to a cloud database instantly.
- **📜 Calculation History & Dashboard**: View beautiful summaries and a full, filterable history table of your past calculations.
- **📊 CSV Export**: Easily download all of your calculation records in a `.csv` format for reporting or offline record-keeping.
- **✨ Premium UI/UX**: Built with a sleek, dark-mode-first aesthetic including glassmorphism cards, micro-animations, fast responsive sidebars, and fluid layout transitions.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Backend/Database**: [Supabase](https://supabase.com/) & PostgreSQL
- **Styling**: Vanilla CSS with customized CSS Custom Properties & responsive design.
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚦 Getting Started

### 1. Requirements

- Node.js (v18.17 or newer)
- A [Supabase](https://supabase.com/) account and project.

### 2. Installation

1. Navigate to the project directory:
   ```bash
   cd aquacalc-app
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```

### 3. Database Configuration

You must set up a `calculations` table in your Supabase project.

1. Go to the SQL Editor in your Supabase Dashboard.
2. Run the following command:

```sql
CREATE TABLE calculations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL, 
  inputs JSONB NOT NULL,
  result NUMERIC NOT NULL,
  unit TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Note: Enabling RLS and configuring policies is recommended for production.
-- For a quick local start, you can allow anonymous access:
ALTER TABLE calculations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow anon access" ON calculations FOR ALL USING (true);
```

### 4. Environment Variables

Create a `.env.local` file at the root of the `aquacalc-app` directory and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 5. Running the Development Server

Start the application by running:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application!

---

## 💡 Usage

- **Dashboard Page**: Access high-level statistics like total calculation volume sorted by test type.
- **Calculation Pages**: Navigate to Alkalinity or Salinity pages, punch in your inputs, hit calculate, and press `Save to History` to persist the results.
- **History Page**: Review past results, filter by test type (alkalinity/salinity), delete incorrect entries, and export your history to CSV.

---
cd aquacalc-app
npm run dev
© 2026 AquaCalc AI — Created by Yashuu
