# FinClarity API Documentation

This document describes the dummy API endpoints created for the FinClarity CSR Next.js demo application.

## Base URL

All API endpoints are relative to your application root (e.g., `http://localhost:3000`)

## Authentication

### POST `/api/auth/login`

Authenticate a user and receive an auth token.

**Request Body:**

```json
{
  "email": "string",
  "password": "string",
  "rememberMe": "boolean (optional)"
}
```

**Demo Credentials:**

- Email: `alex@finclarity.com` / Password: `password123`
- Email: `demo@example.com` / Password: `demo`

**Success Response (200):**

```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": "1",
    "email": "alex@finclarity.com",
    "name": "Alex Mercer",
    "membershipTier": "Premium Member"
  },
  "token": "base64-encoded-token",
  "expiresIn": "30d" // or "24h" if rememberMe is false
}
```

**Error Response (401):**

```json
{
  "error": "User not found" | "Invalid password",
  "message": "Invalid email or password"
}
```

---

## Dashboard

### GET `/api/dashboard`

Fetch dashboard summary data including balance, spending, and savings goals.

**Response (200):**

```json
{
  "user": {
    "name": "Alex",
    "fullName": "Alex Mercer",
    "membershipTier": "Premium Member",
    "greeting": "Good morning" | "Good afternoon" | "Good evening"
  },
  "summary": {
    "currentBalance": {
      "amount": 24560.0,
      "change": 2.4,
      "trend": "up",
      "sparkline": [45, 67, 33, 74, 100]
    },
    "monthlySpending": {
      "amount": 3240.5,
      "change": 12,
      "trend": "up",
      "comparisonText": "12% more than last month"
    },
    "savingsGoal": {
      "name": "New Car",
      "current": 8200,
      "target": 10000,
      "percentage": 82
    }
  },
  "spending": {
    "monthlyChart": [
      {
        "month": "Jan",
        "amount": 3200,
        "percentage": 45
      },
      // ... 6 months total
    ],
    "categories": [
      {
        "name": "Food & Dining",
        "amount": 840,
        "percentage": 26
      }
      // ... more categories
    ]
  }
}
```

---

## Transactions

### GET `/api/transactions`

Fetch transaction history with pagination and filtering.

**Query Parameters:**

- `limit` (integer, default: 4) - Number of transactions to return
- `offset` (integer, default: 0) - Number of transactions to skip
- `type` (string, optional) - Filter by transaction type: `"income"` or `"expense"`

**Response (200):**

```json
{
  "transactions": [
    {
      "id": "txn_001",
      "merchant": "Starbucks",
      "category": "Coffee",
      "icon": "coffee",
      "amount": -5.4,
      "date": "2026-06-12T10:30:00.000Z",
      "status": "pending",
      "type": "expense",
      "timeAgo": "Today",
      "formattedAmount": "-$5.40"
    }
    // ... more transactions
  ],
  "total": 8,
  "limit": 4,
  "offset": 0,
  "hasMore": true
}
```

**Transaction Icons:**

- `coffee` - Coffee shops
- `devices` - Electronics
- `payments` - Payments/Income
- `shopping_cart` - Shopping/Groceries
- `receipt_long` - Default/Other

### POST `/api/transactions`

Add a new transaction (future feature).

**Request Body:**

```json
{
  "merchant": "string",
  "category": "string",
  "amount": "number (negative for expenses, positive for income)",
  "date": "string (ISO date, optional)"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "Transaction added successfully",
  "transaction": {
    "id": "txn_1718198400000",
    "merchant": "Target",
    "category": "Shopping",
    "icon": "receipt_long",
    "amount": -85.5,
    "date": "2026-06-12T15:00:00.000Z",
    "status": "pending",
    "type": "expense"
  }
}
```

---

## User Profile

### GET `/api/user/profile`

Fetch current user profile data.

**Response (200):**

```json
{
  "id": "1",
  "name": "Alex Mercer",
  "email": "alex@finclarity.com",
  "membershipTier": "Premium Member",
  "avatar": null,
  "initials": "A",
  "preferences": {
    "currency": "USD",
    "notifications": true,
    "darkMode": false
  },
  "stats": {
    "accountAge": "2 years",
    "totalTransactions": 1247,
    "savingsGoals": 3,
    "activeCards": 2
  }
}
```

### PATCH `/api/user/profile`

Update user profile.

**Request Body:**

```json
{
  "name": "string (optional)",
  "email": "string (optional)",
  "preferences": {
    "currency": "string (optional)",
    "notifications": "boolean (optional)",
    "darkMode": "boolean (optional)"
  }
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "1"
    // ... updated user data
  }
}
```

---

## Implementation Notes

### CSR (Client-Side Rendering)

All data fetching happens client-side using the native `fetch` API:

```typescript
const response = await fetch("/api/dashboard");
const data = await response.json();
```

### Authentication Flow

1. User submits login form
2. POST to `/api/auth/login`
3. On success, store token in `localStorage`
4. Redirect to `/dashboard`
5. Dashboard checks for token and fetches data

### Data Simulation

- Network delays (300-800ms) simulate real API latency
- Balance and spending amounts vary slightly on each request
- Greeting changes based on current time of day

### Error Handling

All API routes return proper HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized

---

## Testing the APIs

### Using cURL

```bash
# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alex@finclarity.com","password":"password123"}'

# Get dashboard data
curl http://localhost:3000/api/dashboard

# Get transactions with pagination
curl "http://localhost:3000/api/transactions?limit=10&offset=0"

# Get only income transactions
curl "http://localhost:3000/api/transactions?type=income"
```

### Using Browser DevTools

Open the Network tab in your browser's DevTools to see all API calls being made by the application in real-time.

---

## Future Enhancements

Potential additions to make the demo more realistic:

- JWT token validation middleware
- Persistent storage (database integration)
- More complex filtering and sorting
- Pagination for all endpoints
- Rate limiting
- WebSocket support for real-time updates
- Export/import transaction data
- Budget tracking endpoints
- Goals management endpoints
