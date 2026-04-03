# ResumePro — Professional Resume Builder

A modern, full-stack resume builder with smart templates, multi-source import, and real-time customization.

![ResumePro Demo](demo-walkthrough.webp)

## ✨ Features

- **6 Professional Templates** — Classic, Modern, Minimal, Creative, Professional, Executive
- **Multi-Source Import** — Build from Scratch, LinkedIn, Naukri, Resume File (PDF/DOCX), Portfolio Website, or any platform
- **Live Resume Editor** — 3-panel layout with sidebar, section forms, and real-time preview
- **Design Customization** — Font selection, color schemes, heading/body sizes, spacing, margins
- **Drag & Drop Reorder** — Rearrange resume sections with drag-and-drop
- **PDF Export** — Client-side PDF generation using html2canvas + jsPDF
- **Auto-Save** — Debounced auto-save with visual save indicator
- **JWT Authentication** — Secure registration, login, and token-based API access

## 🏗️ Architecture

| Layer | Technology | Port |
|-------|-----------|------|
| **Frontend** | Angular 19 (Standalone, Signals, SCSS) | `4200` |
| **Backend** | Spring Boot 3.3 (REST, Spring Security) | `8080` |
| **Database** | MongoDB 7 (Docker) | `27017` |

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ / npm 9+
- **Java** 17+
- **Maven** 3.8+
- **Docker** (for MongoDB)

### 1. Start MongoDB
```bash
docker run -d --name resumepro-mongo -p 27017:27017 -v resumepro-mongo-data:/data/db mongo:7
```

### 2. Start Backend
```bash
cd resume-builder-api
mvn spring-boot:run
```
Backend starts at `http://localhost:8080`

### 3. Start Frontend
```bash
cd resume-builder-ui
npm install
npx ng serve
```
Frontend runs at `http://localhost:4200`

## 📁 Project Structure

```
ResumeMakerPro/
├── resume-builder-api/          # Spring Boot Backend
│   ├── src/main/java/com/resumepro/
│   │   ├── config/              # Security, CORS, MongoDB config
│   │   ├── controller/          # REST controllers (Auth, Resume, Parser)
│   │   ├── dto/                 # Request/Response DTOs
│   │   ├── exception/           # Global error handling
│   │   ├── model/               # MongoDB document models
│   │   ├── parser/              # Resume import parser service
│   │   ├── repository/          # MongoDB repositories
│   │   ├── security/            # JWT token provider & auth filter
│   │   └── service/             # Business logic (Auth, Resume)
│   └── pom.xml
│
├── resume-builder-ui/           # Angular 19 Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/            # Auth guard, interceptor, services
│   │   │   ├── models/          # TypeScript interfaces & constants
│   │   │   └── pages/           # Page components
│   │   │       ├── landing/     # Landing page with hero & features
│   │   │       ├── auth/        # Login & Register pages
│   │   │       ├── create-resume/ # 3-step creation wizard
│   │   │       ├── editor/      # Main resume editor
│   │   │       └── documents/   # Resume dashboard
│   │   └── styles/              # SCSS design system (variables, mixins, animations)
│   └── angular.json
│
└── README.md
```

## 🔐 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login & get JWT tokens |
| POST | `/api/auth/refresh` | Refresh access token |

### Resumes (Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/resumes` | List user's resumes |
| GET | `/api/resumes/:id` | Get resume by ID |
| POST | `/api/resumes` | Create new resume |
| PUT | `/api/resumes/:id` | Update resume |
| DELETE | `/api/resumes/:id` | Delete resume |
| POST | `/api/resumes/:id/duplicate` | Duplicate resume |
| PUT | `/api/resumes/:id/reorder` | Reorder sections |

## 🎨 Design System

The app uses a custom SCSS design system with:
- **Dark theme** with glassmorphism effects
- **CSS variables** for runtime theme customization
- **Angular Signals** for reactive state management
- **Google Fonts** — Inter & Outfit
- **Material Icons** for consistent iconography

## 📄 License

MIT
