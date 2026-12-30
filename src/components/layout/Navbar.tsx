"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "Explore Products", href: "/products" },
    { label: "AI Finder", href: "/ai-finder" },
    { label: "Become a Seller", href: "/become-a-seller" },
];

function PixelMartLogo() {
    return (
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <svg
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <rect x="2" y="2" width="5" height="22" fill="#1E3CFF" />
                <rect x="7" y="2" width="13" height="5" fill="#1E3CFF" />
                <rect x="15" y="7" width="5" height="7" fill="#1E3CFF" />
                <rect x="7" y="14" width="13" height="5" fill="#1E3CFF" />
                <rect x="15" y="20" width="4" height="4" fill="#0F172A" />
            </svg>
            <span className="font-sans text-[19px] font-bold tracking-[-0.02em] text-[#0F172A]">
                PixelMart
            </span>
        </Link>
    );
}

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 w-full border-b border-[#E8ECF4] bg-white font-sans">
            <nav
                aria-label="Main navigation"
                className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
            >
                {/* Brand */}
                <PixelMartLogo />

                {/* Center Navigation Links (Tablet & Desktop) */}
                <ul className="hidden items-center gap-6 md:flex lg:gap-8">
                    {navLinks.map((item) => {
                        const isActive =
                            item.href === "/"
                                ? pathname === "/"
                                : pathname?.startsWith(item.href);

                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "relative inline-block py-1.5 text-[14px] font-medium tracking-[-0.01em] transition-colors",
                                        isActive
                                            ? "text-[#0F172A]"
                                            : "text-[#1E293B] hover:text-[#1E3CFF]"
                                    )}
                                >
                                    {item.label}
                                    {isActive && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute inset-x-0 -bottom-0.5 h-[2.5px] bg-[#1E3CFF]"
                                        />
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* Right Auth Actions (Tablet & Desktop) */}
                <div className="hidden items-center gap-5 md:flex">
                    <Link
                        href="/login"
                        className="text-[14px] font-medium tracking-[-0.01em] text-[#0F172A] transition-colors hover:text-[#1E3CFF]"
                    >
                        Login
                    </Link>
                    <Link
                        href="/register"
                        className={cn(
                            buttonVariants({ size: "default" }),
                            "h-10 rounded-none bg-[#1E3CFF] px-6 text-[14px] font-medium tracking-[-0.01em] text-white hover:bg-[#1630D9]"
                        )}
                        style={{
                            clipPath:
                                "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                        }}
                    >
                        Register
                    </Link>
                </div>

                {/* Mobile Menu (shadcn Sheet) */}
                <div className="md:hidden">
                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger
                            render={
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Toggle navigation menu"
                                    className="text-[#0F172A]"
                                />
                            }
                        >
                            <Menu className="size-5" />
                        </SheetTrigger>
                        <SheetContent side="right" className="w-72 bg-white p-0 font-sans">
                            <SheetHeader className="border-b border-[#E8ECF4] px-5 py-4">
                                <SheetTitle className="text-left">
                                    <PixelMartLogo />
                                </SheetTitle>
                            </SheetHeader>

                            <div className="flex flex-1 flex-col justify-between px-5 py-6">
                                <ul className="flex flex-col gap-1">
                                    {navLinks.map((item) => {
                                        const isActive =
                                            item.href === "/"
                                                ? pathname === "/"
                                                : pathname?.startsWith(item.href);

                                        return (
                                            <li key={item.href}>
                                                <Link
                                                    href={item.href}
                                                    onClick={() => setOpen(false)}
                                                    className={cn(
                                                        "flex items-center rounded-md px-3 py-2.5 text-[15px] font-medium transition-colors",
                                                        isActive
                                                            ? "bg-[#1E3CFF]/8 text-[#1E3CFF]"
                                                            : "text-[#1E293B] hover:bg-slate-100"
                                                    )}
                                                >
                                                    {item.label}
                                                </Link>
                                            </li>
                                        );
                                    })}
                                </ul>

                                <div className="mt-6 flex flex-col gap-3 border-t border-[#E8ECF4] pt-6">
                                    <Link
                                        href="/login"
                                        onClick={() => setOpen(false)}
                                        className={cn(
                                            buttonVariants({ variant: "outline" }),
                                            "h-10 w-full justify-center text-[14px] font-medium text-[#0F172A]"
                                        )}
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href="/register"
                                        onClick={() => setOpen(false)}
                                        className={cn(
                                            buttonVariants({ size: "default" }),
                                            "h-10 w-full justify-center rounded-none bg-[#1E3CFF] text-[14px] font-medium text-white hover:bg-[#1630D9]"
                                        )}
                                        style={{
                                            clipPath:
                                                "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                        }}
                                    >
                                        Register
                                    </Link>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </header>
    );
}
