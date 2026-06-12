import { NextRequest, NextResponse } from "next/server";

// Transaction categories with icons
const TRANSACTIONS = [
  {
    id: "txn_001",
    merchant: "Starbucks",
    category: "Coffee",
    icon: "coffee",
    amount: -5.4,
    date: new Date().toISOString(),
    status: "pending",
    type: "expense",
  },
  {
    id: "txn_002",
    merchant: "Apple Store",
    category: "Electronics",
    icon: "devices",
    amount: -1299.0,
    date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    status: "cleared",
    type: "expense",
  },
  {
    id: "txn_003",
    merchant: "Monthly Salary",
    category: "Income",
    icon: "payments",
    amount: 4500.0,
    date: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    status: "deposited",
    type: "income",
  },
  {
    id: "txn_004",
    merchant: "Whole Foods",
    category: "Groceries",
    icon: "shopping_cart",
    amount: -124.3,
    date: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
    status: "cleared",
    type: "expense",
  },
  {
    id: "txn_005",
    merchant: "Netflix",
    category: "Subscription",
    icon: "play_circle",
    amount: -15.99,
    date: new Date(Date.now() - 345600000).toISOString(), // 4 days ago
    status: "cleared",
    type: "expense",
  },
  {
    id: "txn_006",
    merchant: "Uber",
    category: "Transportation",
    icon: "directions_car",
    amount: -28.5,
    date: new Date(Date.now() - 432000000).toISOString(), // 5 days ago
    status: "cleared",
    type: "expense",
  },
  {
    id: "txn_007",
    merchant: "Amazon",
    category: "Shopping",
    icon: "shopping_bag",
    amount: -89.99,
    date: new Date(Date.now() - 518400000).toISOString(), // 6 days ago
    status: "cleared",
    type: "expense",
  },
  {
    id: "txn_008",
    merchant: "Gym Membership",
    category: "Health & Fitness",
    icon: "fitness_center",
    amount: -49.99,
    date: new Date(Date.now() - 604800000).toISOString(), // 7 days ago
    status: "cleared",
    type: "expense",
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get("limit") || "4", 10);
  const offset = parseInt(searchParams.get("offset") || "0", 10);
  const type = searchParams.get("type"); // 'income', 'expense', or null for all

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filteredTransactions = [...TRANSACTIONS];

  // Filter by type if specified
  if (type) {
    filteredTransactions = filteredTransactions.filter((t) => t.type === type);
  }

  // Paginate
  const paginatedTransactions = filteredTransactions.slice(
    offset,
    offset + limit,
  );

  // Format dates for display
  const formattedTransactions = paginatedTransactions.map((txn) => {
    const date = new Date(txn.date);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let timeAgo = "Today";
    if (diffDays === 1) timeAgo = "Yesterday";
    else if (diffDays === 2) timeAgo = "2 days ago";
    else if (diffDays === 3) timeAgo = "3 days ago";
    else if (diffDays <= 7) timeAgo = `${diffDays} days ago`;
    else timeAgo = date.toLocaleDateString();

    return {
      ...txn,
      timeAgo,
      formattedAmount:
        (txn.amount >= 0 ? "+" : "-") + "$" + Math.abs(txn.amount).toFixed(2),
    };
  });

  return NextResponse.json({
    transactions: formattedTransactions,
    total: filteredTransactions.length,
    limit,
    offset,
    hasMore: offset + limit < filteredTransactions.length,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { merchant, category, amount, date } = body;

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Create new transaction
    const newTransaction = {
      id: `txn_${Date.now()}`,
      merchant,
      category,
      icon: "receipt_long",
      amount: parseFloat(amount),
      date: date || new Date().toISOString(),
      status: "pending",
      type: amount < 0 ? "expense" : "income",
    };

    return NextResponse.json(
      {
        success: true,
        message: "Transaction added successfully",
        transaction: newTransaction,
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Invalid request",
        message: "Failed to add transaction",
      },
      { status: 400 },
    );
  }
}
