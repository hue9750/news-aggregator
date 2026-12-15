
# Pulse - News Aggregator

A personalized news aggregation platform built using
React, Node.js, Express and MongoDB.

## Features

- News aggregation using GNews API
- Category-based filtering
- Infinite scrolling
- Article reading modal
- Bookmark management
- Reading history
- Simulated three-point summarization
- Conversational news assistant
- Daily news briefing

## Technology Stack

Frontend:
- React
- Vite
- Axios
- Lucide React
- CSS

Backend:
- Node.js
- Express.js
- Mongoose

Database:
- MongoDB Atlas

External API:
- GNews API

## Setup

### Backend

cd backend
npm install

Configure .env with:

PORT=5000
MONGO_URI=your_mongodb_connection
GNEWS_API_KEY=your_api_key

Run:

npm run dev

### Frontend

cd frontend
npm install
npm run dev

Open the local URL shown by Vite.

## Database Collections

- bookmarks
- histories

## Notes

The application uses a demo user ID.
Summarization, chatbot and daily briefing
are simulated backend services.
