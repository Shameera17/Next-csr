import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Get current hour for personalized greeting
  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 18) greeting = "Good afternoon";

  // Generate dynamic data
  const currentBalance = 24560.0 + Math.random() * 1000 - 500;
  const monthlySpending = 3240.5 + Math.random() * 500 - 250;
  const savingsGoalProgress = 82 + Math.random() * 5 - 2.5;

  const dashboardData = {
    user: {
      name: "Alex",
      fullName: "Alex Mercer",
      membershipTier: "Premium Member",
      greeting,
    },
    summary: {
      currentBalance: {
        amount: currentBalance,
        change: 2.4,
        trend: "up",
        sparkline: [45, 67, 33, 74, 100],
      },
      monthlySpending: {
        amount: monthlySpending,
        change: 12,
        trend: "up",
        comparisonText: "12% more than last month",
      },
      savingsGoal: {
        name: "New Car",
        current: Math.round((savingsGoalProgress / 100) * 10000),
        target: 10000,
        percentage: Math.round(savingsGoalProgress),
      },
    },
    spending: {
      monthlyChart: [
        { month: "Jan", amount: 3200, percentage: 45 },
        { month: "Feb", amount: 4650, percentage: 65 },
        { month: "Mar", amount: 3900, percentage: 55 },
        { month: "Apr", amount: 4200, percentage: 85, active: true },
        { month: "May", amount: 3780, percentage: 70 },
        { month: "Jun", amount: 3500, percentage: 60 },
      ],
      categories: [
        { name: "Food & Dining", amount: 840, percentage: 26 },
        { name: "Shopping", amount: 650, percentage: 20 },
        { name: "Transportation", amount: 420, percentage: 13 },
        { name: "Entertainment", amount: 380, percentage: 12 },
        { name: "Bills & Utilities", amount: 550, percentage: 17 },
        { name: "Other", amount: 400, percentage: 12 },
      ],
    },
  };

  return NextResponse.json(dashboardData);
}
