import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  // Later we can add role-based checks here (e.g. admin flag on the user).

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="max-w-xl w-full p-8 bg-neutral-900/80 rounded-xl border border-neutral-800">
        <h1 className="text-2xl font-semibold mb-2">Admin</h1>
        <p className="text-sm text-neutral-400">
          This is an admin-only area where you will manage products, orders, and
          analytics.
        </p>
      </div>
    </main>
  );
}
