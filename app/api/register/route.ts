import { createUser, findUserByEmail } from "@/lib/dummydb";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { fullName, email, password } = await request.json();

    if (!fullName || !email || !password) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 },
      );
    }

    const isExistingUser = await findUserByEmail(email);
    if (isExistingUser) {
      throw new Error("User already exists");
    }

    const hashPassword = await bcrypt.hash(password, 10);
    if (!hashPassword) {
      throw new Error("Invalid Credentials");
    }

    const newUser = await createUser(email, hashPassword, fullName);
    console.log(newUser);

    return NextResponse.json(
      {
        message: "User created successfully",
      },
      { status: 201 },
    );
  } catch (error) {
    console.log((error as Error).message || "Registration failed");
    return NextResponse.json(
      {
        message: (error as Error).message,
      },
      { status: 400 },
    );
  }
}
