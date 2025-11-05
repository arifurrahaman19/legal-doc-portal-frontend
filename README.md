# Legal Document Search Portal

## Project Overview
A React-based legal document search interface that allows users to search and summarize legal documents. The application features a clean, responsive UI with real-time search capabilities and AI-powered document summarization.

## Tech Stack
- **React** (TypeScript)
- **React Query** - Server state management and caching
- **Zod** - Schema validation
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## Frontend Overview
The frontend provides a simple, intuitive interface with:
- Search input field for querying legal documents
- "Search" button to trigger document retrieval
- Loading states during API requests
- Error handling and user feedback
- Automatic result caching by query term using React Query
- Display of AI-generated summaries returned from the backend

## How to Run

### Prerequisites
- Node.js 20+ installed

### Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:8080`

### Build for Production
```bash
npm run build
npm run preview
```

The frontend automatically handles request caching, so identical queries reuse cached results without additional API calls.
