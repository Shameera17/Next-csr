import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 400));

  // Return user profile data
  const userProfile = {
    id: "1",
    name: "Alex Mercer",
    email: "alex@finclarity.com",
    membershipTier: "Premium Member",
    avatar: null,
    initials: "A",
    preferences: {
      currency: "USD",
      notifications: true,
      darkMode: false,
    },
    stats: {
      accountAge: "2 years",
      totalTransactions: 1247,
      savingsGoals: 3,
      activeCards: 2,
    },
  };

  return NextResponse.json(userProfile);
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully",
      user: {
        ...body,
        id: "1",
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Invalid request",
        message: "Failed to update profile",
      },
      { status: 400 },
    );
  }
}
