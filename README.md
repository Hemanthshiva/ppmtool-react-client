# PPMTool React Client

Personal Project Management Tool Frontend - Built with React 18, Redux, and Bootstrap 5.

## Prerequisites

- Node.js >= 18.x
- NPM >= 9.x
- Backend API (PPMTool Java) running on port 8080 (or configured via environment)

## Getting Started

### Installation

1. Clone the repository
2. Navigate to `ppmtool-react-client`
3. Install dependencies:

```bash
npm install
```

### Running the Application

In the project directory, you can run:

```bash
npm start
```

Runs the app in the development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.
You will also see any lint errors in the console.

### Running Tests

```bash
npm test
```

Launches the test runner in the interactive watch mode.
Press `a` to run all tests.

### Building for Production

```bash
npm run build
```

Builds the app for production to the `build` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

## Docker

You can run the frontend in a container or as part of the full stack.

### Frontend only (from this folder)

From `ppmtool-react-client/`:

```bash
docker-compose up --build
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Full stack (from repository root)

From the repository root `ppm-tool-fullstack/`:

```bash
docker-compose up --build
```

This starts the backend API, MySQL, and this React client together.

## Architecture & Tech Stack

- **React 18**: UI Library
- **Redux & React-Redux**: State Management
- **Redux Thunk**: Middleware for async actions
- **Axios**: HTTP Client (Centralized in `src/apiClient.js`)
- **React Router DOM v5**: Routing (Note: v5 is used for compatibility)
- **Bootstrap 5**: Styling
- **JWT Decode**: Token handling
- **Jest & React Testing Library**: Testing

## Key Changes in Recent Upgrade

- Upgraded to React 18.
- Centralized API calls using `apiClient.js`.
- Replaced deprecated `redux-devtools-extension` with `@redux-devtools/extension`.
- Updated `jwt-decode` to v4 (named exports).
- Configured Jest for modern ESM module support (axios).
- Updated Dockerfile to Node 18.
