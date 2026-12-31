import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardRedirectPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        redirect("/login");
    }

    const role = ((session.user as { role?: string }).role || "buyer").toLowerCase();

    if (role === "admin") {
        redirect("/admin/overview");
    }
    if (role === "seller") {
        redirect("/seller/overview");
    }

    redirect("/buyer/overview");
}

