# EventFlow – Event Management & Registration Platform

EventFlow is a full-stack MERN application that allows organizations to create, publish, and manage events while enabling participants to discover events and register online for free.

Organizations can manage their events, customize registration forms, track registrations, and export participant information through a centralized dashboard.

## Features

### 1. Organization Management
- Organization registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Protected organization dashboard.
- Organization-specific event management.

### 2. Event Management
- Create, edit, and delete events.
- Add event descriptions, dates, locations, capacity, and cover images.
- Publish and unpublish events.
- Generate public event URLs using unique slugs.
- Manage ticket categories.

### 3. Dynamic Registration Form Builder
- Create custom registration fields.
- Support text, email, number, dropdown, checkbox, and textarea fields.
- Configure required fields.
- Add options for dropdown fields.

### 4. Participant Registration
- Public event landing pages.
- Dynamic registration forms.
- Free ticket registration.
- Registration capacity validation.
- Unique registration IDs.
- Registration confirmation page.
- Email confirmation using Nodemailer.

### 5. Dashboard and Participant Management
- View total events and registrations.
- Track upcoming and past events.
- View recent registrations.
- Search and filter participants.
- Export participant information as CSV.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React 19, Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing | React Router DOM 7 |
| HTTP Requests | Axios |
| Notifications | React Hot Toast |
| Icons | Lucide React |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Email | Nodemailer |
| Development Tools | Nodemon, Oxlint |
| Version Control | Git, GitHub |

## Project Structure

```text
event-management-platform/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone https://github.com/komalharbola/event-management-platform.git
cd event-management-platform
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
npm install
```

Create a `.env` file in the server directory using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

For production, use:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

Create a `.env` file inside the client directory:

```env
VITE_BASE_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run at:

`http://localhost:5173`

### 4. Frontend Build and Lint

Create a production build:

```bash
npm run build
```

Run the code linter:

```bash
npm run lint
```

Preview the production build locally:

```bash
npm run preview
```

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret used for JWT authentication |
| CLIENT_URL | Frontend URL used for CORS |
| EMAIL_USER | Email account used to send confirmations |
| EMAIL_PASS | Email app password |

### Frontend

| Variable | Description |
|---|---|
| VITE_BASE_URL | Backend API base URL |

**Security:** Never commit `.env` files or expose database credentials, JWT secrets, or email passwords. Use `.env.example` files containing placeholder values.

## Main API Routes

The backend exposes REST APIs under the `/api` prefix.

| Module | Endpoint | Method |
|---|---|---|
| Authentication | `/api/auth/register` | POST |
| Authentication | `/api/auth/login` | POST |
| Authentication | `/api/auth/me` | GET |
| Events | `/api/events` | GET |
| Events | `/api/events` | POST |
| Events | `/api/events/:id` | PUT |
| Events | `/api/events/:id` | DELETE |
| Events | `/api/events/:id/publish` | PATCH |
| Public Events | `/api/events/public/:slug` | GET |
| Registration Fields | `/api/events/:id/registration-fields` | PUT |
| Ticket Categories | `/api/events/:id/ticket-categories` | PUT |
| Registrations | `/api/registrations/:slug` | POST |
| Participants | `/api/registrations` | GET |
| Dashboard | `/api/dashboard` | GET |

Protected endpoints require a valid JWT bearer token.

## Database Models

The application uses MongoDB with Mongoose.

### Organization
Stores organization information, including name, email, phone, password, logo, and description.

### Event
Stores event details, dates, location, capacity, publishing status, registration fields, ticket categories, and organization ownership.

### Registration
Stores participant details, registration ID, selected ticket category, custom form answers, and related event and organization references.

## Application Assumptions

- All registrations are free; no payment gateway is integrated.
- Each organization can manage only its own events.
- Only published events are available for public registration.
- Registration is subject to event and ticket category capacity.
- Participants receive a unique registration ID after successful registration.
- Email confirmations are sent using the configured email account.

## Security

- Passwords are hashed before being stored.
- JWT authentication protects private routes.
- Backend middleware verifies authenticated organizations.
- Event ownership is checked before organization-specific modifications.
- Environment variables are used for sensitive configuration.

## Deployment

Deployment details will be updated after hosting the application.

- **Frontend URL:** To be added
- **Backend URL:** To be added
- **GitHub Repository:** https://github.com/komalharbola/event-management-platform.git

## Demo Credentials

Add a dedicated test organization account here after deployment, if available.

Do not include production credentials or personal secrets.

## Future Improvements

- Enhanced event landing page customization.
- More advanced participant analytics.
- Additional event management features.
- Automated backend and frontend testing.

---

**Built with the MERN Stack.**

EventFlow – Gather. Create. Celebrate.