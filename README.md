# FinTrack: Personal Finance Dashboard

A full-stack web app for recording income and expenses and seeing your balance at a glance.

## Features

- Add, view, edit and delete transactions
- Automatic totals for income, expense and balance, formatted in Indian rupees (₹)
- Pie chart comparing income with expense
- Data stored in MongoDB
- Input validation in the browser and in the database schema

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript (Fetch API), Chart.js |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Other | dotenv, CORS |

## Project Structure

```
├── backend/
│   ├── models/Transaction.js   # Transaction schema
│   └── server.js               # Express REST API
├── frontend/
│   ├── images/
│   ├── index.html              # Landing page
│   ├── dashboard.html          # Dashboard
│   ├── script.js               # API calls and UI logic
│   └── style.css
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20.19 or later
- A MongoDB database (local or MongoDB Atlas)

### Installation

```bash
git clone https://github.com/jaisinghbora07-a11y/personal-financial-dashboard.git
cd personal-financial-dashboard
npm install
```

Create a `.env` file in the project root:

```
MONGO_URI=your_mongodb_connection_string
```

Start the server from inside the `backend` folder, so that it can find `.env`:

```bash
cd backend
node server.js
```

Then open `frontend/dashboard.html` in your browser. The API runs at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/transactions` | List all transactions |
| GET | `/transactions/:id` | Get one transaction |
| POST | `/transactions` | Create a transaction |
| PUT | `/transactions/:id` | Update a transaction |
| DELETE | `/transactions/:id` | Delete a transaction |

Example request body:

```json
{
  "amount": 500,
  "category": "Food",
  "type": "Expense",
  "date": "2026-12-21"
}
```

## Planned Improvements

- User authentication
- Savings calculation and financial goals
- Category-wise expense chart and reports
- Edit form in place of browser prompts
- Mobile-friendly layout

## Author

Jai Bora ([GitHub](https://github.com/jaisinghbora07-a11y))
