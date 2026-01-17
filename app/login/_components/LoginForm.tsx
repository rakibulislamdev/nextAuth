"use client"
import { credentialLogin } from "@/app/api/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const formData = new FormData(e.currentTarget)
            const res = await credentialLogin(formData)

            if (res && res.error) {
                setError(res.error)
            } else if (res && res.success) {
                router.push("/")
            }

        } catch (error) {
            console.error((error as Error).message)
            setError((error as Error).message)
        } finally {
            setLoading(false)

        }
    }



    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                </label>
                <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full"
                />
            </div>

            <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                    Password
                </label>
                <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    className="w-full"
                />
            </div>


            {
                error && (<div className="bg-destructive/10 border border-destructive/20 rounded p-3 text-destructive text-sm">
                    {error}
                </div>)
            }




            <Button disabled={loading} type="submit" className="w-full bg-black text-white" variant={"link"}>
                {loading ? "Signing in..." : "Sign In"}

            </Button>
        </form>
    )
}
