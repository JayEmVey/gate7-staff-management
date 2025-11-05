# Gate7 Staff Management

A lite HR website for coffee shop staff operations.

## Features
- Login/Authentication
- Check-in/Check-out
- Scheduling (register work, day parts, day off)

## Tech Stack
- Frontend: React
- Backend: Node.js, Express
- Database: MongoDB

## Setup
1. Install MongoDB locally and start it.
2. In server folder: `npm install` then `node index.js`
3. In client folder: `npm install` then `npm start`

## API Endpoints
- POST /api/auth/login
- POST /api/checkin/checkin
- PUT /api/checkin/checkout
- GET /api/schedule
- POST /api/schedule (register shift)
- POST /api/schedule/dayoff
