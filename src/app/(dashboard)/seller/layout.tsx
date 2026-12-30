import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardShell from "@/app/component/DashboardShell";

export default async function SellerLayout({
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
    if (role !== "seller") {
        redirect(role === "admin" ? "/admin/overview" : "/buyer/overview");
    }

    return <DashboardShell role="seller">{children}</DashboardShell>;
}

