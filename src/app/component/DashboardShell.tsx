"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    BarChart3,
    CreditCard,
    Flag,
    LayoutGrid,
    ListOrdered,
    MessageSquare,
    Package,
    Plus,
    ShoppingBag,
    User,
    Users,
} from "lucide-react";
import { cn } from "cn";
import { signOut, useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarSeparator,
    SidebarTrigger,
} from "@/components/ui/sidebar";

export type DashboardRole = "buyer" | "seller" | "admin";

interface NavItem {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
}

const navByRole: Record<DashboardRole, { title: string; roleLabel: string; items: NavItem[] }> = {
    buyer: {
        title: "Buyer dashboard",
        roleLabel: "Buyer",
        items: [
            { label: "Overview", href: "/buyer/overview", icon: LayoutGrid },
            { label: "My Purchases", href: "/buyer/purchases", icon: ShoppingBag },
            { label: "My Reviews", href: "/buyer/reviews", icon: MessageSquare },
            { label: "Profile", href: "/buyer/profile", icon: User },
        ],
    },
    seller: {
        title: "Seller dashboard",
        roleLabel: "Seller",
        items: [
            { label: "Overview", href: "/seller/overview", icon: LayoutGrid },
            { label: "Add Product", href: "/seller/add-product", icon: Plus },
            { label: "My Products", href: "/seller/products", icon: Package },
            { label: "Sales", href: "/seller/sales", icon: ListOrdered },
            { label: "Earnings", href: "/seller/earnings", icon: BarChart3 },
            { label: "Reviews", href: "/seller/reviews", icon: MessageSquare },
            { label: "Profile", href: "/seller/profile", icon: User },
        ],
    },
    admin: {
        title: "Admin dashboard",
        roleLabel: "Admin",
        items: [
            { label: "Overview", href: "/admin/overview", icon: LayoutGrid },
            { label: "Users", href: "/admin/users", icon: Users },
            { label: "Seller Applications", href: "/admin/seller-applications", icon: Flag },
            { label: "Products", href: "/admin/products", icon: Package },
            { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
            { label: "Payments", href: "/admin/payments", icon: CreditCard },
            { label: "Reviews", href: "/admin/reviews", icon: MessageSquare },
        ],
    },
};

export default function DashboardShell({
    role,
    children,
}: {
    role: DashboardRole;
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const { data: session } = useSession();

    const config = navByRole[role];
    const user = session?.user;
    const displayName = user?.name || (role === "admin" ? "Farhan Admin" : role === "seller" ? "Nodi Studio" : "Sadia Karim");
    const displayRole = ((user as { role?: string } | undefined)?.role || config.roleLabel);
    const formattedRole = displayRole.charAt(0).toUpperCase() + displayRole.slice(1);
    const initials = displayName
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const handleLogout = async () => {
        await signOut();
        router.push("/login");
        router.refresh();
    };

    return (
        <TooltipProvider>
            <SidebarProvider
                style={
                    {
                        "--sidebar": "#0D1025",
                        "--sidebar-foreground": "#9BA3B8",
                        "--sidebar-accent": "#171C3A",
                        "--sidebar-accent-foreground": "#FFFFFF",
                        "--sidebar-border": "rgba(255, 255, 255, 0.1)",
                    } as React.CSSProperties
                }
            >
                <Sidebar collapsible="icon" className="border-r-0 bg-[#0D1025] font-sans">
                    <SidebarHeader className="px-4 py-5">
                        <Link href="/" className="flex items-center gap-2.5">
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 26 26"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                                className="shrink-0"
                            >
                                <rect x="2" y="2" width="5" height="22" fill="#FFFFFF" />
                                <rect x="7" y="2" width="13" height="5" fill="#FFFFFF" />
                                <rect x="15" y="7" width="5" height="7" fill="#FFFFFF" />
                                <rect x="7" y="14" width="13" height="5" fill="#FFFFFF" />
                                <rect x="15" y="20" width="4" height="4" fill="#6B84FF" />
                            </svg>
                            <span className="text-[18px] font-bold tracking-[-0.02em] text-white group-data-[collapsible=icon]:hidden">
                                PixelMart
                            </span>
                        </Link>
                    </SidebarHeader>

                    <SidebarContent className="px-2">
                        <SidebarGroup className="p-0">
                            <SidebarGroupContent>
                                <SidebarMenu className="gap-1">
                                    {config.items.map((item) => {
                                        const isActive =
                                            pathname === item.href ||
                                            pathname?.startsWith(`${item.href}/`);
                                        const Icon = item.icon;

                                        return (
                                            <SidebarMenuItem key={item.href}>
                                                <SidebarMenuButton
                                                    isActive={isActive}
                                                    tooltip={item.label}
                                                    render={<Link href={item.href} />}
                                                    className={cn(
                                                        "h-10 rounded-none px-3 text-[13.5px] font-medium transition-colors",
                                                        isActive
                                                            ? "bg-[#1E3CFF] text-white hover:bg-[#1E3CFF] hover:text-white data-active:bg-[#1E3CFF] data-active:text-white"
                                                            : "text-[#9BA3B8] hover:bg-white/5 hover:text-white"
                                                    )}
                                                >
                                                    <Icon className="size-4 shrink-0" />
                                                    <span>{item.label}</span>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        );
                                    })}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>

                        <SidebarSeparator className="my-4 bg-white/10" />

                        <SidebarGroup className="p-0">
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            tooltip="Back to marketplace"
                                            render={<Link href="/" />}
                                            className="h-9 rounded-none px-3 text-[13px] font-normal text-[#9BA3B8] hover:bg-white/5 hover:text-white"
                                        >
                                            <span>Back to marketplace</span>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>

                    <SidebarFooter />
                </Sidebar>

                <SidebarInset className="min-w-0 bg-[#F5F7FB] font-sans">
                    {/* Top Dashboard Header */}
                    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E2E8F0] bg-white px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center gap-3">
                            <SidebarTrigger className="text-[#0D1025] md:hidden" />
                            <h2 className="text-[15px] font-medium text-[#0D1025]">
                                {config.title}
                            </h2>
                        </div>

                        <div className="flex items-center gap-3 sm:gap-4">
                            <div className="flex items-center gap-2.5">
                                <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden bg-[#FBCFE8] text-[12px] font-bold text-[#0D1025]">
                                    {user?.image ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={user.image}
                                            alt={displayName}
                                            referrerPolicy="no-referrer"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        initials
                                    )}
                                </div>
                                <div className="hidden leading-tight sm:block">
                                    <p className="text-[13px] font-semibold text-[#0D1025]">
                                        {displayName}
                                    </p>
                                    <p className="text-[11.5px] text-[#64748B]">
                                        {formattedRole}
                                    </p>
                                </div>
                            </div>

                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleLogout}
                                className="h-9 rounded-none border-[#0D1025] bg-white px-4 text-[13px] font-medium text-[#0D1025] hover:bg-[#0D1025] hover:text-white"
                            >
                                Logout
                            </Button>
                        </div>
                    </header>

                    {/* Main Content */}
                    <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
                </SidebarInset>
            </SidebarProvider>
        </TooltipProvider>
    );
}

