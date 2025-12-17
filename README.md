# HRMS Mock Frontend

A modern, fully mock frontend for Human Resource Management System built with React and TypeScript.

## Features

- **Authentication**: Login and Registration (mock)
- **Dashboard**: Overview with statistics and recent activity
- **Employee Management**: View and manage employees
- **Leave Management**: Request, approve, and track leaves
- **Attendance**: Check-in/check-out and track attendance
- **Timesheet**: Log work hours by project and task
- **Projects & Tasks**: Manage projects and assign tasks

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React (icons)
- date-fns (date formatting)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Demo Credentials

You can use any password with these emails:

- **Admin**: admin@hrms.com
- **Manager**: manager@hrms.com
- **Employee**: employee@hrms.com

## Project Structure

```
src/
├── components/     # Reusable components (Layout, etc.)
├── context/        # React context (AuthContext)
├── pages/          # Page components
├── services/       # Mock data and services
├── types/          # TypeScript type definitions
├── App.tsx         # Main app component with routing
└── main.tsx        # Entry point
```

## Mock Data

All data is currently mocked and stored in `src/services/mockData.ts`. The application simulates API calls but doesn't connect to any backend yet.

## Default Data

The system automatically initializes with the following default data (defined in `src/constants/defaults.ts`):

- **Roles**: Admin, Manager, Employee
- **Departments**: Engineering, Sales, HR, Finance
- **Leave Types**: Casual, Sick, Earned

These constants are used throughout the application to ensure consistency and can be easily updated in one place.

## Next Steps

When connecting to the backend:

1. Replace mock services with actual API calls
2. Add form validation and error handling
3. Implement proper state management
4. Add loading states and error boundaries
5. Connect authentication to backend endpoints

