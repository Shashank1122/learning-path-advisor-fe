# Learning Path Advisor - Frontend

Frontend application for the Learning Path Advisor built with React, TypeScript, and Vite.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

**Note:** Make sure the backend server is running on `http://localhost:3001` for the frontend to work properly.

## Build

To build for production:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## Features

### Resource Catalogue

- Browse all learning resources with pagination support
- Search resources by text (searches title and description)
- Filter by resource type (Article, Video, Tutorial, Course)
- Filter by difficulty (Beginner, Intermediate, Advanced)
- Filter by tag
- Pagination controls with customizable items per page (5, 10, 20, 50)
- Click on any resource to view detailed information in a modal

### AI Learning Path Advisor

- Enter a learning goal in natural language
- Optionally specify the maximum number of recommended resources
- Get AI-style recommendations based on keyword matching
- View recommended resources with total estimated time
- Click on recommended resources to view details

## Assumptions and Limitations

### Assumptions

1. **Backend Availability**: The frontend assumes the backend API is running on `http://localhost:3001`. This is configured via Vite proxy in development.

2. **API Response Format**: The frontend expects the exact API response formats as defined in the backend. Any changes to the backend API structure will require frontend updates.

3. **Browser Support**: The application uses modern JavaScript features and assumes a modern browser with ES2020+ support.

4. **Network Errors**: Network errors are displayed to the user, but automatic retry logic is not implemented.

### Limitations

1. **No Routing**: The application uses conditional rendering instead of a routing library (React Router). Navigation is handled via tabs.

2. **No State Management**: The application uses React's built-in state management (useState, useEffect) without external state management libraries like Redux or Zustand.

3. **Basic Error Handling**: Error handling is implemented but could be enhanced with more detailed error messages and recovery options.

4. **No Authentication**: The application does not include user authentication or authorization features.

5. **No Persistence**: User preferences, search history, or other local data are not persisted across sessions.

6. **Visual Polish**: As per requirements, visual polish is minimal. The UI is functional but not highly styled.

7. **Pagination**: Pagination is now implemented with configurable items per page. The API supports page and limit parameters.

8. **No Caching**: API responses are not cached, so every filter change triggers a new API call.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ResourceCatalogue.tsx    # Main catalogue view with filters
│   │   ├── ResourceDetail.tsx       # Modal for resource details
│   │   └── LearningPathAdvisor.tsx # AI recommendation panel
│   ├── services/
│   │   └── api.ts                   # API client service
│   ├── types/
│   │   └── models.ts                # TypeScript type definitions
│   ├── App.tsx                      # Main app component
│   └── main.tsx                     # Entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## TypeScript

The application uses strict TypeScript typing throughout:
- All API responses are typed
- Component props are typed
- State variables are typed
- API service methods have proper return types

