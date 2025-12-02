# Interview Questions API

A simple Node.js/Express API that serves interview questions categorized by topic (data-structures, algorithms, design, database, networking, web).

## Setup Instructions

### 1. Install Node.js
Download and install from https://nodejs.org/ (LTS version recommended)

### 2. Install Dependencies
```bash
cd interview_api
npm install
```

### 3. Start the API Server
```bash
npm start
```

The server will run on `http://localhost:3001`

### 4. Test the API
Open in your browser or use curl:
```bash
# Get a random data-structures question
curl "http://localhost:3001/interview-questions?category=data-structures"

# Get available categories
curl "http://localhost:3001/categories"

# Health check
curl "http://localhost:3001/health"
```

## Configure Flutter App to Use Local API

Update `lib/providers/interview_provider.dart` and change:
```dart
const _baseUrl = 'https://YOUR_API_HOST/interview-questions';
```

To:
```dart
const _baseUrl = 'http://localhost:3001/interview-questions';
```

Then hot reload the Flutter app.

## API Endpoints

### GET /interview-questions?category=<category>
Returns a random interview question for the specified category.

**Categories:**
- `data-structures`
- `algorithms`
- `design`
- `database`
- `networking`
- `web`

**Response:**
```json
{
  "category": "data-structures",
  "question": "Explain the difference between an array and a linked list.",
  "difficulty": "easy",
  "topics": ["arrays", "linked-lists", "memory"],
  "discussUrl": "https://www.geeksforgeeks.org/linked-list-vs-array/"
}
```

### GET /categories
Returns all available categories.

### GET /health
Health check endpoint.

## Deployment

To deploy this API online (e.g., on Heroku, AWS, or Render), update the Flutter app's base URL to the deployed server address.

## Development

To run with auto-reload during development:
```bash
npm run dev
```

This requires `nodemon` (already in devDependencies).
