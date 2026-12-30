import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardShell from "@/app/component/DashboardShell";

export default async function BuyerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        redirect("/login");
    }

    const role = (session.user as { role?: string }).role || "buyer";
    if (role !== "buyer") {
        redirect(role === "admin" ? "/admin/overview" : "/seller/overview");
    }

    return <DashboardShell role="buyer">{children}</DashboardShell>;
}

