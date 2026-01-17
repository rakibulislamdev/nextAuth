"use client"

import SocialLogin from "../login/_components/SocialLogin"
import Link from "next/link"
import RegisterForm from "./_components/RegisterForm"

export default function SignupPage() {

    return (
        <div className="min-h-screen bg-background">
            <main className="flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-md">
                    <div className="bg-card border border-border rounded-lg shadow-sm p-8">
                        <h1 className="text-2xl font-bold text-foreground mb-2">Create Account</h1>
                        <p className="text-muted-foreground mb-6">Sign up to get started with us</p>

                        <SocialLogin />

                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-border"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-card text-muted-foreground">Or continue with email</span>
                            </div>
                        </div>

                        <RegisterForm />

                        <p className="text-center text-muted-foreground text-sm mt-6">
                            Already have an account?{" "}
                            <Link href="/login" className="text-primary hover:underline font-medium">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </main>
        </div>
    )
}
