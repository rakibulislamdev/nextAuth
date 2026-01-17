import { auth } from "@/auth";
import Link from "next/link";

export default async function Home() {
  // auth() ফাংশন কল করলে সেশন ডাটা পাওয়া যাবে
  const session = await auth();

  return (
    <div className="min-h-screen p-10 bg-gray-50">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">

        <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>

        {session ? (
          // ইউজার লগড-ইন থাকলে এই অংশ দেখাবে
          <div>
            <p className="text-green-600 font-semibold mb-4">
              ✅ আপনি লগড-ইন আছেন (Logged In)
            </p>

            <div className="space-y-2 border p-4 rounded bg-gray-50">
              <p>
                <span className="font-bold">Name:</span> {session.user?.name}
              </p>
              <p>
                <span className="font-bold">Email:</span> {session.user?.email}
              </p>
              <p>
                <span className="font-bold">ID:</span> {(session.user as any)?.id}
              </p>
              <p>
                <span className="font-bold">Role:</span>{" "}
                {/* আপনার কাস্টম রোল এখানে দেখা যাবে */}
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs uppercase font-bold">
                  {(session.user as any)?.role}
                </span>
              </p>
            </div>

            {/* লগআউট বাটন (ঐচ্ছিক) */}
            <form action="/api/auth/signout" method="POST" className="mt-6">
              <button
                type="submit"
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Sign Out
              </button>
            </form>
          </div>
        ) : (
          // ইউজার লগড-ইন না থাকলে এই অংশ দেখাবে
          <div>
            <p className="text-red-500 font-semibold mb-4">
              ❌ আপনি লগড-ইন নন
            </p>
            <Link
              href="/login"
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Go to Login Page
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}