import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";


export default function RegisterForm() {

    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const formData = new FormData(e.currentTarget)
            const fullName = formData.get("full-name")
            const email = formData.get("email")
            const password = formData.get("password")

            const res = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fullName,
                    email,
                    password
                })
            })

            if (res.status === 201) {
                router.push("/login")
            } else {
                const data = await res.json()
                setError(data.message || "Registration failed")
            }


            e.currentTarget.reset()

        } catch (error) {
            console.log((error as Error).message)
            setError((error as Error).message || "Something went wrong")
        } finally {
            setLoading(false)
        }

    }


    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                </label>
                <Input
                    id="full-name"
                    name="full-name"
                    type="text"
                    placeholder="John Doe"
                    className="w-full"
                    required
                />
            </div>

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
                    placeholder="Create a password (min 6 characters)"
                    className="w-full"
                />
            </div>

            {
                error && (<div className="bg-destructive/10 border border-destructive/20 rounded p-3 text-destructive text-sm">
                    {error}
                </div>)
            }



            <Button disabled={loading} type="submit" className="w-full cursor-pointer bg-black text-white">
                {loading ? "Creating account..." : "Create Account"}
            </Button>
        </form>
    )
}
