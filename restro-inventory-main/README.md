# 🍽️ Restaurant Inventory & Recipe Management System

A high-performance, transaction-safe, full-stack inventory management system designed for commercial kitchens and restaurants. It features a modern, responsive **React (Vite + TypeScript + Tailwind CSS)** admin dashboard connected seamlessly to a high-performance **FastAPI** backend with database transaction safety and **Supabase (PostgreSQL)** database storage.

---

## 🚀 Key Features (What the App Does)

- **📊 Real-time Kitchen Analytics & Dashboard**: 
  - High-level KPIs (Total Inventory Value, Low Stock Alerts, Total SKUs, Active Suppliers).
  - Category-wise inventory value breakdown with intuitive visual progress bars.
  - Low-stock and high-value item spotlights to optimize procurement.
- **📦 Comprehensive Inventory & Stock Tracking**:
  - Full catalog listing with unique SKUs, current stock quantities, units of measurement, and item costs.
  - Detailed ingredient views including historical transaction auditing logs.
- **📂 Catalog & Supplier Registry**:
  - Category classification (`Main Course`, `Drinks`, `Ingredients`, etc.) with customized colors and icons.
  - Interactive supplier ledger detailing contact info, reliability, address, and specialty categories.
- **📈 Atomic Stock Transactions**:
  - A secure, unified ledger auditing `IN`, `OUT`, `WASTE`, and `ADJUSTMENT` transactions.
  - A robust backend validation engine that prevents stock adjustments from driving inventory quantities below zero.
- **🍳 Recipe & Kitchen Production Matrix**:
  - Full recipe composition modeling linking components directly to ingredient inventory levels.
  - **Dynamic Recipe Production Engine**: Scales required ingredient quantities using a custom multiplier, validates stock availability across all components, deducts items atomically, and audits outgoing transactions under a single rollback-safe database transaction.

---

## 🛠️ Tech Stack

The application is architected as a decoupled frontend-backend system for maximum scalability and clean separation of concerns:

### 💻 Frontend (Admin Client)
- **Core Framework**: [React 18](https://react.dev/) with [Vite](https://vitejs.dev/) (lightning-fast dev server & compilation)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (strict static typing across components, models, and contexts)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (responsive grid designs and customizable utilities)
- **Icons**: [Lucide React](https://lucide.dev/) (sleek, modern iconography)
- **API Integration**: Centralized API Client (`src/api/apiClient.ts`) implementing an **Adapter Pattern** that smoothly bridges gaps between the frontend's visual model and the backend's database structures.

### ⚙️ Backend (API Server)
- **Core Framework**: [FastAPI](https://fastapi.tiangolo.com/) (asynchronous, high-performance, type-safe Python API)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (managed instance hosted via [Supabase](https://supabase.com/))
- **Database Driver**: [asyncpg](https://github.com/MagicStack/asyncpg) (highly efficient asynchronous driver utilizing connection pooling)
- **Validation**: [Pydantic v2](https://docs.pydantic.dev/) (strict request/response payload typing and field formatting)
- **Workspace Manager**: [uv](https://github.com/astral-sh/uv) (ultra-fast Rust-based Python package manager and runner)
- **Testing**: [pytest](https://docs.pytest.org/) (57 mocked scenario tests checking happy paths, missing items, and payload errors in absolute isolation)

---

## ⚙️ Local Setup & Run Steps

To run the full-stack system locally, run the backend API server and frontend React app side-by-side.

### 1. Prerequisites
- **Node.js**: `>= 18.x` (with `npm` package manager)
- **Python**: `>= 3.12`
- **uv**: (Recommended) Install via `pip install uv`

---

### 2. Backend Setup (`/Restaurant`)

1. Open your terminal and navigate to the backend directory:
   ```bash
   cd Restaurant
   ```

2. Install backend dependencies using `uv`:
   ```bash
   uv sync
   ```
   *(Alternatively, using standard pip: `pip install -e .`)*

3. Configure environment variables:
   Copy the template environment file:
   ```bash
   cp .env.example .env
   ```
   Open the newly created `.env` file and input your database credentials:
   ```env
   DATABASE_URL=postgresql://postgres.your-ref:your-password@aws-0-us-east-1.pooler.supabase.com:5432/postgres
   API_KEY=your-secure-random-api-key
   ENV=development
   PORT=8000
   ```
   > ⚠️ **Note**: In `development` mode (leaving `API_KEY` blank or empty), API-key authentication is bypassed to allow quick exploration of the Swagger API Docs.

4. Start the FastAPI server:
   ```bash
   uv run uvicorn main:app --reload --port 8000
   ```

5. Once started, access:
   - **Interactive Swagger Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
   - **ReDoc Schema Documentation**: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

---

### 3. Frontend Setup (`/restro-inventory-main/restro-inventory-main`)

1. Open a new terminal session and navigate to the React project subdirectory:
   ```bash
   cd "restro-inventory-main/restro-inventory-main"
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Setup local configuration:
   Create a basic `.env` file in the frontend folder if not already present:
   ```env
   VITE_SUPABASE_URL=https://localhost:5173
   VITE_SUPABASE_ANON_KEY=dummy-key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Once started, open your browser and navigate to:
   - **Local Web Application**: [http://localhost:5173](http://localhost:5173)

---

## 🔀 Dev Proxy & System Integration

The React app runs on port `5173` and maps requests internally using Vite's server proxy:
- All `/api/*` endpoints are dynamically proxied to `http://localhost:8000/*` to seamlessly resolve cross-origin resource sharing (CORS) constraints during development.

---

## 🧪 Running Backend Unit Tests

Ensure backend server logic integrity by running the test suite in complete database-isolated mock environments:
```bash
cd Restaurant
uv run python -m pytest
```
All 57 test scenarios should pass successfully!
