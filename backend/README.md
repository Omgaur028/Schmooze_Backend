# Startup Idea Validator — Backend

## Stack
- Node.js + Express
- MongoDB (Mongoose)
- Anthropic Claude API

## Setup

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env`:
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
ANTHROPIC_API_KEY=your_anthropic_api_key
```

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint      | Description              |
|--------|---------------|--------------------------|
| POST   | /ideas        | Submit idea + AI analyze |
| GET    | /ideas        | List all ideas           |
| GET    | /ideas/:id    | Get full report          |
| DELETE | /ideas/:id    | Delete an idea           |

## Deploy to Render
1. Push to GitHub
2. Create new Web Service on Render
3. Set environment variables
4. Build command: `npm install`
5. Start command: `npm start`
