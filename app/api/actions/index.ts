"use server";

import { signIn } from "@/auth";

export async function credentialLogin(formData: FormData) {
  try {
    const response = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });

    if (response?.error) {
      return { error: "Invalid email or password" };
    }

    return { success: true, message: "Login successful" };
  } catch (error) {
    console.log((error as Error).message);
    throw new Error((error as Error).message);
  }
}
