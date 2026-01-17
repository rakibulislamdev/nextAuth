import { Button } from "@/components/ui/button";

export default function SocialLogin() {
    return (
        <Button
            variant="outline"
            className="w-full mb-6 flex items-center justify-center gap-2 bg-transparent"
        >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
            </svg>
            Sign in with Google
        </Button>
    )
}
