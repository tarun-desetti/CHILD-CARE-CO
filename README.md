# Child Care Co. – Full-Stack Therapy Center Management System (React Version)

Welcome to the React, Node.js, Express, and MongoDB version of **Child Care Co.** This project is rebuilt from the ground up to match the full-stack architecture listed on your resume. It implements a fully responsive user landing page, a secure JWT-based login/registration system, automated patient record tracking, and a premium administrative analytics dashboard with graphics.

---

## 🚀 Tech Stack

### Frontend
- **Framework:** React.js (Vite)
- **Routing:** React Router DOM (v6)
- **Icons:** Lucide React
- **Graphics/Charts:** Recharts (SVG Charts)
- **Special Animations:** Lightfall (Canvas GL streak animation via `ogl` library)
- **Styling:** Custom CSS, Google Font (Poppins), FontAwesome, and Bootstrap grid framework.

### Backend & Database
- **Runtime:** Node.js + Express
- **ORM / ODM:** Mongoose (MongoDB)
- **Authentication:** JSON Web Tokens (JWT) & bcrypt.js (password hashing)
- **Dev Tools:** Nodemon, CORS middleware

---

## 🛠️ Installation & Setup (How to run locally)

### Prerequisites
1. Ensure **Node.js** is installed (`node -v` should show `v22.x` or similar).
2. Ensure **MongoDB** is running locally (e.g., via MongoDB Compass on port `27017`) OR update the connection string in the `.env` file to a MongoDB Atlas cluster URI.

### Step 1: Start the Backend Server
1. Open a terminal and navigate to `react-version/backend/`:
   ```bash
   cd react-version/backend
   npm install
   npm run dev
   ```
2. The server will run on `http://localhost:5000`.
3. **Auto-Seeding:** On the first launch, the backend will automatically seed the database with:
   - **Admin Account:** `admin@childcare.co` / `AdminPassword123!`
   - **Test User Account:** `user@childcare.co` / `UserPassword123!`
   - Several dummy appointments and linked patient histories so your dashboard is instantly filled!

### Step 2: Start the React Frontend
1. Open a second terminal window and navigate to `react-version/frontend/`:
   ```bash
   cd react-version/frontend
   npm install
   npm run dev
   ```
2. Open your browser and navigate to `http://localhost:5173`.

---

## 📂 System Architecture & Schema Integrity

### 1. Unified Authentication
Users register and log in via the React interface. Upon successful login, the Node.js server signs a JSON Web Token (JWT) that contains the user's role (`user` or `admin`). The frontend stores this token in `localStorage` and attaches it to subsequent requests in the `Authorization` header (`Bearer <token>`).

### 2. Referential Database Schema & Integrity
Although MongoDB is a Document store, we designed a **relational document structure** with indexes for fast lookups.

*   **User Schema (`models/User.js`):** Stores account information and credentials. Role-based control (`user` vs `admin`).
*   **Appointment Schema (`models/Appointment.js`):** Holds booking records (name, email, date, department, status, phone).
*   **Patient Schema (`models/Patient.js`):** Contains health files. It maintains **referential integrity** through a database link to appointments:
    ```javascript
    appointmentHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' }]
    ```
*   **Automated Referential Linking:** When a user books an appointment, the backend controller performs a search on `Patient` by email. If the patient does not exist, it creates a new patient record; if they do exist, it links the new `Appointment ID` into the patient's `appointmentHistory` array and updates their therapies list.

---

## 🌐 API Route Specifications

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| **POST** | `/api/auth/register` | Public | Registers a new standard user |
| **POST** | `/api/auth/login` | Public | Authenticates credentials and returns a JWT |
| **GET** | `/api/auth/me` | Private | Returns details of currently logged-in user |
| **POST** | `/api/appointments` | Public | Book an appointment; automatically links/creates a Patient record |
| **GET** | `/api/appointments` | Admin Only | List all booked appointments |
| **PUT** | `/api/appointments/:id` | Admin Only | Update appointment status (Pending, Approved, Completed, Cancelled) |
| **DELETE** | `/api/appointments/:id` | Admin Only | Delete an appointment record |
| **GET** | `/api/patients` | Admin Only | Search / list clinical patient records |
| **PUT** | `/api/patients/:id` | Admin Only | Update patient medical notes |
| **GET** | `/api/patients/stats/summary` | Admin Only | Fetch statistics for dashboard (Monthly trends & department counts) |

---

## 🎯 Interview Cheat-Sheet & Talking Points

Here are key answers to prepare for interviewers:

1.  **"How did you implement animations and styling?"**
    - *Answer:* "I kept the clean, responsive layout structure using the Bootstrap grid, but I migrated it to React components. For the login and registration pages, I integrated a premium glassmorphic container overlaid on top of a WebGL canvas rendering falling light streaks, powered by the `ogl` WebGL library. This provides hardware-accelerated animations with mouse interaction while maintaining top performance."
2.  **"How does the patient records feature work?"**
    - *Answer:* "Every time an appointment is booked, the backend intercepts the transaction, searches for a patient matching the user's email, and links the new appointment object ID to the patient's record array. The admin can then browse the patient directory, select any patient, view their clinical visit history, and update therapist notes that sync to the MongoDB backend."
3.  **"Why did you use MongoDB instead of SQL?"**
    - *Answer:* "MongoDB was selected for its schema flexibility, allowing clinical records and patient therapeutic notes to expand over time without requiring heavy migrations. To maintain relations, I utilized mongoose's reference fields to link appointments to patient documents, and indexed fields like name and email to guarantee sub-millisecond search lookups."
