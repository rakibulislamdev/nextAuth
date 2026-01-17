"use client"

import Link from "next/link"
import SocialLogin from "./_components/SocialLogin"
import LoginForm from "./_components/LoginForm"


export default function LoginPage() {

    return (
        <div className="min-h-screen bg-background">
            <main className="flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-md">
                    <div className="bg-card border border-border rounded-lg shadow-sm p-8">
                        <h1 className="text-2xl font-bold text-foreground mb-2">Login</h1>
                        <p className="text-muted-foreground mb-6">Sign in to your account to continue</p>

                        <SocialLogin />

                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-border"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-card text-muted-foreground">Or continue with email</span>
                            </div>
                        </div>

                        <LoginForm />

                        <p className="text-center text-muted-foreground text-sm mt-6">
                            Don't have an account?{" "}
                            <Link href="/register" className="text-primary hover:underline font-medium">
                                Sign Up
                            </Link>
                        </p>
                    </div>
                </div>
            </main>
        </div>
    )
}
