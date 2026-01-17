import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginForm() {
    return (
        <form className="space-y-4">
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                </label>
                <Input
                    id="email"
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
                    type="password"
                    placeholder="Enter your password"
                    className="w-full"
                />
            </div>


            <div className="bg-destructive/10 border border-destructive/20 rounded p-3 text-destructive text-sm">
                Error
            </div>


            <Button type="submit" className="w-full bg-black text-white" variant={"link"}>
                {/* {loading ? "Signing in..." : "Sign In"} */}
                Sign In
            </Button>
        </form>
    )
}
