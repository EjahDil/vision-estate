# Vision Estates

Real Estate Management Platform focused on verified listings, role-based access, and a clean separation between API endpoints and business logic.

**Project Rundown**
- FastAPI backend with JWT auth and optional 2FA.
- MongoDB data store for users, listings, and feedback.
- Service layer for business rules and reuse across endpoints.
- Separate middleware, security, and API routing modules.
- React frontend scaffold (Vite) prepared to run alongside the API.

**Structure**
- `src/api/routes` FastAPI endpoints only.
- `src/services` Business logic for auth, listings, feedback, admin.
- `src/security` Auth, token, and role dependencies.
- `src/middleware` HTTP middleware such as request IDs.
- `src/db` Database client and collections.
- `src/schemas` Pydantic models.
- `scripts` Optional scripts such as demo data seeding.
- `frontend` React app scaffold (Vite).

**Backend Implementation Logic**
1. Incoming request passes through `RequestIDMiddleware` to attach `X-Request-ID` and logging context.
2. CORS middleware validates origin based on `CORS_ORIGINS`.
3. API routes accept validated request models and call the service layer.
4. Services perform business rules and database access.
5. Auth dependencies in `src/security/auth.py` validate tokens and roles for protected routes.
6. Services return normalized data or raise HTTP exceptions; routes shape the final response.
7. Database access is centralized in `src/db/database.py` with collections exposed for services.

**API Overview**
- `POST /auth/register` Register a user.
- `POST /auth/login` Login with username/password (2FA gated if enabled).
- `POST /auth/login/2fa` Verify TOTP and issue a token.
- `POST /auth/enable-2fa` Enable 2FA for the current user.
- `GET /user-view/public-listings` Public listings.
- `GET /user-view/listings` Authenticated listings view.
- `POST /user-view/feedback` Submit feedback (buyer role only).
- `GET /admin/stats` Platform stats (admin role).

**Local Development (Without Docker)**
1. Create `.env` from `.env.example` and update values.
2. Install dependencies.

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

3. Run the API.

```bash
uvicorn main:app --app-dir src --reload --host 0.0.0.0 --port 8000
```

**Docker (Backend + Mongo + Frontend)**
```bash
docker compose up --build
```

**Frontend**
- Location: `frontend`
- Start locally:

```bash
cd frontend
npm install
npm run dev
```

- Configure the API base URL:

```bash
VITE_API_BASE_URL=http://localhost:8000
```

**Demo Data**
- Seed sample data manually:

```bash
python scripts/seed_demo_data.py
```

**Environment Variables**
- `MONGODB_URI`
- `MONGODB_DB`
- `ADMIN_USERNAME`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `SECRET_KEY`
- `ALGORITHM`
- `ACCESS_TOKEN_EXPIRE_MINUTES`
- `CORS_ORIGINS`

![Screen](screen.png)
