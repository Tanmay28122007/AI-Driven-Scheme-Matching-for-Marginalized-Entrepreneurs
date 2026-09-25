# 🚀 ArthSetu - Vercel Production Deployment Guide

This guide details the exact steps and architecture to deploy the **ArthSetu AI-Driven Scheme Matching Platform** (MoSJE SIH26092) to **Vercel** with maximum performance, edge CDN caching, and serverless API integration.

---

## 🏛 Architecture on Vercel

```mermaid
graph TD
    User([User / Entrepreneur]) --> VercelCDN[Vercel Global Edge Network]
    
    subgraph Frontend [Static SPA Delivery]
        VercelCDN -->|Static Assets /*| Dist[Vite React 19 Production Bundle /dist]
        Dist --> SPA[Single Page App Routing]
    end
    
    subgraph Backend [Serverless Execution]
        VercelCDN -->|/api/* Rewrites| API[api/index.ts - Vercel Serverless Function]
        API --> ExpressApp[src/server/app.ts Express Engine]
        ExpressApp --> Gemini[Google Gemini 2.5 Flash AI]
        ExpressApp --> Supabase[(Supabase PostgreSQL Primary DB)]
    end
```

1. **Client**: Vite compiles React 19, Lucide icons, and Leaflet maps into `dist/`. Vercel distributes this globally with 1-year immutable caching for `/assets/*` and instant HTML hydration.
2. **Serverless API**: Requests to `/api/*` are handled by `api/index.ts`, invoking the hardened Express backend containing all 14 endpoints (Schemes, Partners, Routing, Auth, Gemini AI, and Emergency Desks).

---

## ⚙️ Environment Variables Required on Vercel

In your **Vercel Project Dashboard** (`Settings` -> `Environment Variables`), configure the following keys for **Production**, **Preview**, and **Development**:

| Variable | Description | Client/Server |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Google Gemini API key for AI Chat and Document Verification | Server (Private) |
| `SUPABASE_URL` | Supabase project URL (e.g. `https://xxxx.supabase.co`) | Server (Private) |
| `SUPABASE_ANON_KEY` | Supabase public anonymous key | Server (Private) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service-role secret key (enables zero-trust admin ops) | Server (Private) |
| `VITE_SUPABASE_URL` | Supabase URL exposed to browser client | Client (Public) |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key exposed to browser client | Client (Public) |

---

## 📦 Deployment Methods

### Option 1: Deploy via GitHub (Recommended)

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: complete Vercel serverless and production readiness"
   git push origin main
   ```
2. Navigate to [vercel.com/new](https://vercel.com/new).
3. Import your GitHub repository (`arthsetu-scheme-matching`).
4. Vercel automatically detects the framework:
   - **Framework Preset**: `Vite`
   - **Build Command**: `vite build` (or `npm run vercel-build`)
   - **Output Directory**: `dist`
5. Open **Environment Variables** and enter the keys listed in the table above.
6. Click **Deploy**.

---

### Option 2: Deploy via Vercel CLI

1. Install the Vercel CLI globally (if not already installed):
   ```bash
   npm install -g vercel
   ```
2. Log in to Vercel:
   ```bash
   vercel login
   ```
3. Deploy to preview:
   ```bash
   vercel
   ```
4. Deploy to production:
   ```bash
   vercel --prod
   ```

---

## 🧪 Post-Deployment Verification Checklist

Once deployed, verify that the following endpoints return `HTTP 200 OK`:

1. **Static App**: Visit your Vercel deployment URL (e.g., `https://your-project.vercel.app/`). Verify the UI loads instantly with icons and fonts.
2. **API Health**: Visit `https://your-project.vercel.app/api/health`
   - Expected JSON:
     ```json
     {
       "status": "ok",
       "service": "ArthSetu MoSJE SIH26092 Backend",
       "version": "1.0.0",
       "primaryDatabase": "Supabase" (or "Local Fallback"),
       "geminiConfigured": true
     }
     ```
3. **Schemes Directory**: Visit `https://your-project.vercel.app/api/schemes`
   - Expected JSON: Returns 1,000 verified schemes (`"total": 1000`).
4. **Channel Partners**: Visit `https://your-project.vercel.app/api/partners`
   - Expected JSON: Returns all 47 channel partners with GPS coordinates.
5. **Emergency Contacts**: Visit `https://your-project.vercel.app/api/emergency-contacts`
   - Expected JSON: Returns all 28 emergency desks (SOS, Apex, Nodal, District).
6. **Gemini Chatbot**: Open the floating chatbot on the website and send an inquiry (e.g. *"What schemes are available for SC women in Rajasthan?"*).
