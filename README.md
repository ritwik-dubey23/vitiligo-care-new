# Vitiligo Care — Full-Stack Clinic Website

**Dedicated Vitiligo Care | Expert Guidance. Personalised Care. Continued Support.**

A complete, responsive MERN-stack clinic website built with React (Vite), Node.js, Express, MongoDB/Mongoose, and **Vita – Your Skin Care Assistant** powered by the Google Gemini API through the backend.

## Features & Pages

- **Home** — Editorial hero, why choose us, care approach (Understand, Assess, Personalise, Monitor), treatment overview, medical leadership intro, and consultation CTA
- **About Us** — Vision, mission, and patient-first philosophy
- **Understanding Vitiligo** — Educational guide covering causes, symptoms, non-contagious nature, treatment overview, when to consult a dermatologist, and medical disclaimer
- **Treatments** — Medical management, Narrowband UVB phototherapy, targeted phototherapy, and selected surgical options for stable vitiligo
- **Our Doctors** — Transparent editable doctor profile placeholders
- **Our Centres** — Ujjain, Madhya Pradesh centre details (editable placeholders), Google Maps placeholder, and future expansion notice
- **Book Consultation** — Appointment request form connected to Express/MongoDB, plus private status lookup by reference code and mobile number
- **Online Consultation** — Process overview, request form with optional private photo upload (stored outside public folders), consent confirmation, and in-person examination notice
- **Patient Stories & Experiences** — Clearly labelled demo placeholders reserved for genuinely consented stories
- **Contact Us** — Placeholder clinic details and enquiry form connected to Express/MongoDB
- **Policies** — Privacy Policy, Terms & Conditions, Consent Policy, Cancellation & Refund Policy, and Medical Disclaimer
- **Vita – Your Skin Care Assistant** — Floating educational chatbot on all pages calling `/api/chat` on the backend

## Project Structure

```text
├── server/
│   ├── config/db.js                  # Mongoose connection + preview storage status
│   ├── controllers/                  # Appointment, contact, online consultation & chat handlers
│   ├── middleware/                   # Private multer upload & error handler
│   ├── models/                       # Mongoose schemas (Appointment, ContactEnquiry, OnlineConsultation)
│   ├── routes/api.js                 # REST API routes with rate limiting
│   ├── services/geminiService.js     # Server-side @google/genai Interactions API service
│   └── utils/                        # Input validation & private local preview store
├── server.ts                         # Express entrypoint (mounts /api + Vite dev/static serving)
└── src/
    ├── assets/images/                # Generated clinic photography
    ├── components/                   # Reusable Header, ClinicImage, VitaChatWidget
    ├── data/clinicContent.js         # Editable clinic details, placeholders & policies
    ├── layouts/MainLayout.jsx        # 3-zone header, mobile menu, footer, Vita widget
    ├── pages/                        # All 11 routed website pages
    └── services/api.js               # Axios API client
```

## Environment Setup

Copy `.env.example` to `.env` (or configure secrets in **Settings > Secrets**):

```env
PORT=3000
NODE_ENV=development
GEMINI_API_KEY=your_gemini_api_key_here
GOOGLE_CLOUD_PROJECT=1076229108717
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/vitiligo_care?retryWrites=true&w=majority
APP_URL=http://localhost:3000
```

- **Never** commit `.env` or place secret keys in frontend source files.
- When `MONGODB_URI` is not yet configured, form submissions are persisted safely to a private server-side file (`./data/clinic-store.json`, excluded from Git and public static serving) so preview testing works out of the box. As soon as `MONGODB_URI` is configured, all records automatically store in MongoDB via Mongoose.
- Optional patient photos uploaded via `/online-consultation` are saved privately in `./private_uploads/` and are never served over public HTTP URLs.

## Running Locally

```bash
npm install
npm run dev
```

For production builds:

```bash
npm run build
npm start
```

## Key API Endpoints

- `GET /api/health` — Server, database mode, and assistant configuration status
- `POST /api/appointments` — Submit a consultation request
- `GET /api/appointments/lookup?referenceCode=VC-...&mobile=...` — Privately check a single appointment request
- `POST /api/contacts` — Submit a contact enquiry
- `POST /api/online-consultations` — Submit an online consultation request (supports optional `multipart/form-data` image field `photo`, max 5 MB JPG/PNG/WebP)
- `POST /api/chat` — Send a question to **Vita – Your Skin Care Assistant** via the backend Gemini service
