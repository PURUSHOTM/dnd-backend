## Backend (Express + MongoDB)

### Setup
- cd `backend`
- `npm install`
- Create `.env` in `backend/` with:
  - `MONGODB_URI=your-mongodb-uri`
  - `MONGODB_DBNAME=dragdrop_demo`
  - `PORT=3001`

### Run
- `npm start`

API base: `http://localhost:3001`

### Endpoints
- GET `/api/positions`
- POST `/api/positions` with body `{ positions: { label1, label2, label3 } }`

