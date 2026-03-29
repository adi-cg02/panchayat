# Panchayat - Community Complaint System

"Your Voice for a Better Community"

Panchayat is a full-stack web application designed for rural and society communities to seamlessly report and track local issues. Users can submit complaints using text or voice notes, categorize the issues (e.g., Water, Electricity), and admins can manage and resolve them.

## Features

- **User Authentication**: Simple login and signup (User and Admin roles).
- **Dashboard**: View all complaints in a card grid format.
- **Filters**: Filter complaints by Category and Status.
- **Voice Notes**: Submit an audio recording along with (or instead of) a text description using the Web Audio API.
- **Admin Controls**: Dedicated admins can change the status of complaints or delete them entirely.
- **Responsive & Rural-Friendly UI**: High contrast, simple navigation, large icons, and clear typography.

---

## Folder Structure

```
Panchayat/
├── frontend/
│   ├── index.html        # Login / Signup page
│   ├── dashboard.html    # Main dashboard to view complaints
│   ├── create.html       # Form to submit a new complaint (with Audio)
│   ├── css/
│   │   ├── style.css     # Global styles and variables
│   │   └── dashboard.css # Specific styles for the dashboard grid
│   └── js/
│       ├── api.js        # API wrapper and auth utilities
│       ├── auth.js       # Login and Signup logic
│       ├── dashboard.js  # Fetching complaints, filtering, admin actions
│       └── create.js     # Form submission and Voice Recording logic
│
└── backend/
    ├── package.json      # Node.js dependencies
    ├── server.js         # Express main entry point
    ├── models/
    │   ├── User.js       # Mongoose User Schema
    │   └── Complaint.js  # Mongoose Complaint Schema
    └── routes/
        ├── auth.js       # Authentication endpoints
        └── complaints.js # Complaint CRUD endpoints
```

---

## Prerequisites

To run this project locally, you need:
1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** (Local instance or MongoDB Atlas cluster) - [Download here](https://www.mongodb.com/try/download/community)
3. **Python 3** (Optional, for easily serving the frontend via HTTP)

---

## Setup Instructions

### 1. Backend Setup

1. Open your terminal and navigate to the `backend` folder:
   ```bash
   cd path/to/Panchayat/backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. *(Optional)* By default, the app uses `mongodb://localhost:27017/panchayat`. If you are using MongoDB Atlas, create a `.env` file inside the `backend` folder and add your connection string:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   *The server is now running on `http://localhost:5000`.*

### 2. Frontend Setup

Since the frontend is built using standard HTML/CSS/JS (Vanilla), you can just open the files directly in your browser. However, because we use the Web Audio (`MediaRecorder`) API and `fetch`, it's highly recommended to serve the files via a local static web server to avoid CORS/Origin restrictions.

1. Open a **new terminal tab**.
2. Navigate to the `frontend` folder:
   ```bash
   cd path/to/Panchayat/frontend
   ```
3. Use Python to start a simple HTTP server:
   ```bash
   python -m http.server 8000
   ```
4. Open your browser and go to:
   ```
   http://localhost:8000
   ```

### 3. Usage Guide

1. **Sign Up**: Start by creating an account. Check the **"Create as Admin user"** box if you want to test the admin controls.
2. **Dashboard**: You will see the empty dashboard. Click on "New Complaint".
3. **Create Complaint**: Fill out the title, select a category block, and optionally click "Record Voice Note" to attach an audio file to your complaint. Submit it.
4. **Admin Features**: If you are logged in as an Admin, you will see a dropdown to change the "Pending" status to "In Progress" or "Resolved", as well as a delete button beneath each complaint card on the dashboard.

---

## Technical Stack

- **Frontend**: HTML5, Vanilla CSS3 (Custom Variables, Flexbox, CSS Grid), Vanilla JavaScript (ES6+), Google Material Icons.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose ODM).
- **Audio Processing**: MediaRecorder API for audio capture on the frontend, standard base64 strings passed over JSON to the backend.
