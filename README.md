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

