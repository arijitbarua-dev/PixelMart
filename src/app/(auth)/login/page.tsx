"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { authClient, signIn } from "@/lib/auth-client";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";

function getDashboardPath(role?: string | null) {
    const normalized = role?.toLowerCase();
    if (normalized === "admin") return "/admin/overview";
    if (normalized === "seller") return "/seller/overview";
    return "/buyer/overview";
}

function LoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const product = searchParams.get("product");
    const callbackUrl = searchParams.get("callbackUrl");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);

    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const { error: signInError } = await signIn.email({
            email: email.trim(),
            password,
        });

        if (signInError) {
            setLoading(false);
            setError(signInError.message || "Invalid email or password.");
            return;
        }

        const sessionRes = await authClient.getSession();
        const role = (sessionRes?.data?.user as { role?: string } | undefined)?.role;
        const target = callbackUrl || getDashboardPath(role);

        setLoading(false);
        router.push(target);
        router.refresh();
    };

    const handleGoogleLogin = async () => {
        setError("");
        setGoogleLoading(true);
        const target = callbackUrl || "/dashboard";
        const { error: socialError } = await signIn.social({
            provider: "google",
            callbackURL: target,
            newUserCallbackURL: target,
        });
        if (socialError) {
            setError(socialError.message || "Failed to continue with Google.");
            setGoogleLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mx-auto w-full max-w-[420px]"
        >
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[32px]">
                Log in to PixelMart
            </h1>

            {/* Contextual Notice Banner */}
            <div className="mt-5 bg-[#EBF0FF] px-4 py-3.5 text-[13.5px] leading-[1.55] text-[#1E293B]">
                {product
                    ? `Log in to buy ${product}. We take you to checkout next.`
                    : "Log in to buy products or access your downloads. We take you to checkout next."}
            </div>

            {error && (
                <div
                    role="alert"
                    className="mt-4 border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[13px] text-[#B91C1C]"
                >
                    {error}
                </div>
            )}

            <form onSubmit={handleEmailLogin} className="mt-6 space-y-4">
                <div>
                    <label
                        htmlFor="login-email"
                        className="block text-[13px] font-medium text-[#0D1025]"
                    >
                        Email
                    </label>
                    <input
                        id="login-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 h-11 w-full rounded-none border border-[#CBD5E1] bg-white px-3.5 text-[14px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                    />
                </div>

                <div>
                    <label
                        htmlFor="login-password"
                        className="block text-[13px] font-medium text-[#0D1025]"
                    >
                        Password
                    </label>
                    <input
                        id="login-password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Your password"
                        className="mt-1.5 h-11 w-full rounded-none border border-[#CBD5E1] bg-white px-3.5 text-[14px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                    />
                </div>

                <Button
                    type="submit"
                    disabled={loading || googleLoading}
                    className="mt-2 h-11 w-full rounded-none bg-[#1E3CFF] text-[14px] font-medium text-white hover:bg-[#1630D9]"
                    style={{
                        clipPath:
                            "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                    }}
                >
                    {loading ? "Logging in..." : "Log in"}
                </Button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-[#E2E8F0]" />
                <span className="text-[12.5px] text-[#64748B]">or</span>
                <span className="h-px flex-1 bg-[#E2E8F0]" />
            </div>

            {/* Google OAuth */}
            <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading || googleLoading}
                className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-11 w-full gap-2.5 rounded-none border-[#0D1025] bg-white text-[14px] font-semibold text-[#0D1025] hover:bg-[#F8FAFC]"
                )}
            >
                <svg className="size-4.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285F4"
                    />
                    <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                    />
                    <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                    />
                    <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                    />
                </svg>
                {googleLoading ? "Redirecting..." : "Continue with Google"}
            </button>

            <p className="mt-6 text-[13px] text-[#475569]">
                New to PixelMart?{" "}
                <Link
                    href="/register"
                    className="font-medium text-[#1E3CFF] underline underline-offset-4 hover:text-[#1630D9]"
                >
                    Create an account
                </Link>
            </p>
        </motion.div>
    );
}

export default function Login() {
    return (
        <main className="grid min-h-[calc(100vh-68px)] w-full grid-cols-1 bg-white font-sans lg:grid-cols-2">
            {/* Left Form Column */}
            <div className="flex items-center justify-center px-4 py-12 sm:px-8 lg:px-12">
                <Suspense fallback={<div className="h-96 w-full max-w-[420px]" />}>
                    <LoginForm />
                </Suspense>
            </div>

            {/* Right Side Image */}
            <div className="relative hidden min-h-[540px] lg:block">
                <Image
                    src="/login_side_image.jpg"
                    alt="PixelMart geometric pattern"
                    fill
                    priority
                    className="object-cover"
                />
            </div>
        </main>
    );
}
