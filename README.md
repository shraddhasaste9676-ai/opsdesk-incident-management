 OpsDesk – Incident Management System

A full-stack incident management platform built using the MERN stack. OpsDesk helps engineering teams report, track, prioritize and resolve infrastructure incidents through a centralized dashboard.

Features

- Dashboard: View total, open, in-progress, resolved and critical incidents.
- Incident Management: Create, view, update and delete incidents.
- Severity Management: Categorize incidents as Low, Medium, High or Critical.
- Status Tracking: Track incidents through Open, In Progress and Resolved states.
- Search: Find incidents by title.
- Filtering: Filter incidents by severity and status.
- Data Persistence: Store incident records in MongoDB.
- Validation: Validate user inputs using Mongoose and frontend form constraints.
- Error Handling: Provide structured API error responses.
- Responsive Interface: Access the dashboard on desktop and mobile screens.

Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Node.js | JavaScript runtime |
| Express.js | REST API |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modeling |
| Tailwind CSS | Styling |
| Axios | HTTP requests |
| Lucide React | Icons |
| Vite | Frontend build tooling |

 Application Architecture

The application follows a client-server architecture.

```text
React Frontend
      |
      | Axios HTTP requests
      |
Express REST API
      |
      | Routes
      |
Controllers
      |
      | Mongoose
      |
MongoDB Atlas


Project Structure

opsdesk/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── screenshots/
└── README.md


REST API Endpoints

Base URL: [`/api/incidents`](https://github.com/shraddhasaste9676-ai/opsdesk-incident-management)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Retrieve incidents |
| GET | `/:id` | Retrieve one incident |
| GET | `/stats` | Retrieve dashboard statistics |
| POST | `/` | Create an incident |
| PUT | `/:id` | Update an incident |
| DELETE | `/:id` | Delete an incident |

Additional query parameters:

- `status`: Filter by incident status.
- `severity`: Filter by incident severity.
- `search`: Search incident titles.

Example:

`GET /api/incidents?status=Open&severity=Critical`

Installation and Setup

Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- VS Code

 1. Clone the repository

git clone https://github.com/YOUR_USERNAME/opsdesk-incident-management.git
cd opsdesk-incident-management


2. Configure the backend


cd server
npm install


Create a `.env` file:


PORT=5000
MONGO_URI=your_mongodb_connection_string


 3. Start the backend


npm run dev


The backend runs at `http://localhost:5000`.

4. Configure the frontend

Open another terminal:


cd client
npm install


Create a `.env` file:


VITE_API_URL=http://localhost:5000/api


5. Start the frontend


npm run dev


Open the Vite URL displayed in the terminal, normally `http://localhost:5173`.

Screenshots

Add actual screenshots of your running application here.

Dashboard

![OpsDesk Dashboard](screenshots/dashboard.png)<img width="1915" height="920" alt="dashboard png" src="https://github.com/user-attachments/assets/8531c059-7201-4b56-9c6f-305dfb8c8da6" />


Incident Management

![Incident Management](screenshots/incidents.png)<img width="1915" height="920" alt="dashboard png" src="https://github.com/user-attachments/assets/c763095b-dc47-4c25-9479-c4a789fb292f" />


Testing

The application should be verified against the following workflows:

- Incident creation and database persistence.
- Incident retrieval.
- Incident status and severity updates.
- Incident deletion.
- Search and filtering.
- Invalid input validation.
- Invalid and nonexistent incident IDs.
- Dashboard statistics.
- Frontend and backend integration.

Document the actual tests performed and their results before submission.

AI Development Experience – Code0

Code0, the VS Code extension provided in the assessment instructions, was used during development as an AI-assisted development tool.

The following development activities were performed or reviewed with Code0. The exact prompts, suggestions and independently verified results are documented below.

 Activity 1 – Backend architecture review

Objective: Review Express server setup and MongoDB connection.

Code0 assistance: Examined server initialization, database connection handling and environment variable usage.

Independent verification: [Document the checks performed.]

Outcome: [Document the actual result.]

 Activity 2 – REST API review

Objective: Review incident CRUD operations.

Code0 assistance: Examined controllers, routes, Mongoose validation and API response handling.

Independent verification: [Document the Postman tests performed.]

Outcome: [Document the actual result.]

 Activity 3 – Backend validation and debugging

Objective: Identify validation and filtering issues.

Code0 assistance: Reviewed input validation, filtering, error handling and API edge cases.

Independent verification: [Document the invalid-input and filter tests performed.]

Outcome: [Document the actual result.]

Activity 4 – React frontend review

Objective: Review React component implementation and API integration.

Code0 assistance: Examined React state management, API requests, loading states, error handling and responsive design.

Independent verification: [Document the browser tests performed.]

Outcome: [Document the actual result.]

Activity 5 – Final engineering review

Objective: Perform a final code-quality and reliability review.

Code0 assistance: Reviewed maintainability, performance, validation, security and testing gaps.

Independent verification: [Document the changes accepted and tests performed.]

Outcome:[Document the actual result.]

AI assistance was used as a development aid. Suggested code and changes were reviewed and tested before being incorporated into the application.

Known Limitations

- No authentication or role-based authorization.
- No real-time incident notifications.
- No incident assignment workflow.
- No automated incident escalation.
- No historical incident analytics.

These features may be considered for future development.

Future Improvements

- User authentication and authorization.
- Incident assignment to engineering teams.
- Real-time notifications.
- Incident activity logs.
- SLA tracking and escalation.
- Advanced operational analytics.

Author

Shraddha Saste

GitHub:(https://github.com/shraddhasaste9676-ai/opsdesk-incident-management)

---

Developed as a practical full-stack MERN application for the Software Developer Intern assessment at Frigga Cloud.
