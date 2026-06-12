import { NextRequest, NextResponse } from "next/server";

// Dummy user database
const USERS = [
  {
    id: "1",
    email: "alex@finclarity.com",
    password: "password123",
    name: "Alex Mercer",
    membershipTier: "Premium Member",
  },
  {
    id: "2",
    email: "demo@example.com",
    password: "demo",
    name: "Demo User",
    membershipTier: "Basic Member",
  },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, rememberMe } = body;

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Find user
    const user = USERS.find((u) => u.email === email);

    if (!user) {
      return NextResponse.json(
        { error: "User not found", message: "Invalid email or password" },
        { status: 401 },
      );
    }

    // Check password
    if (user.password !== password) {
      return NextResponse.json(
        { error: "Invalid password", message: "Invalid email or password" },
        { status: 401 },
      );
    }

    // Generate dummy token
    const token = Buffer.from(`${user.id}:${Date.now()}`).toString("base64");

    // Return success response
    return NextResponse.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        membershipTier: user.membershipTier,
      },
      token,
      expiresIn: rememberMe ? "30d" : "24h",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request", message: "Failed to process login request" },
      { status: 400 },
    );
  }
}
