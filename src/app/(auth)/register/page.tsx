"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { signIn, signUp } from "@/lib/auth-client";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [emailTouched, setEmailTouched] = useState(false);
    const [photoUrl, setPhotoUrl] = useState("");
    const [password, setPassword] = useState("");
    const [uploading, setUploading] = useState(false);
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [error, setError] = useState("");

    const isEmailInvalid =
        emailTouched && email.trim().length > 0 && !emailRegex.test(email.trim());

    const passwordChecks = [
        { label: "At least 6 characters", met: password.length >= 6 },
        { label: "One uppercase letter", met: /[A-Z]/.test(password) },
        { label: "One lowercase letter", met: /[a-z]/.test(password) },
    ];
    const isPasswordValid = passwordChecks.every((c) => c.met);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setError("");
        setUploading(true);

        try {
            const formData = new FormData();
            formData.append("image", file);

            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();

            if (!res.ok || !data.url) {
                setError(data.error || "Image upload failed.");
            } else {
                setPhotoUrl(data.url);
            }
        } catch {
            setError("Failed to upload image. Please try again.");
        } finally {
            setUploading(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        }
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setEmailTouched(true);
        setError("");

        if (!emailRegex.test(email.trim())) {
            return;
        }
        if (!isPasswordValid) {
            setError("Please satisfy all password requirements.");
            return;
        }

        setLoading(true);

        const { error: signUpError } = await signUp.email({
            name: name.trim(),
            email: email.trim(),
            password,
            image: photoUrl.trim() || undefined,
            callbackURL: "/login",
        });

        setLoading(false);

        if (signUpError) {
            setError(signUpError.message || "Could not create account.");
            return;
        }

        router.push("/login");
        router.refresh();
    };

    const handleGoogleSignup = async () => {
        setError("");
        setGoogleLoading(true);
        const { error: socialError } = await signIn.social({
            provider: "google",
            callbackURL: "/dashboard",
            newUserCallbackURL: "/dashboard",
        });
        if (socialError) {
            setError(socialError.message || "Failed to continue with Google.");
            setGoogleLoading(false);
        }
    };

    return (
        <main className="grid min-h-[calc(100vh-68px)] w-full grid-cols-1 bg-white font-sans lg:grid-cols-2">
            {/* Left Side Image */}
            <div className="relative hidden min-h-[600px] lg:block">
                <Image
                    src="/register_side_image.jpg"
                    alt="PixelMart illustration"
                    fill
                    priority
                    className="object-cover"
                />
            </div>

            {/* Right Form Column */}
            <div className="flex items-center justify-center px-4 py-10 sm:px-8 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="mx-auto w-full max-w-[420px]"
                >
                    <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[32px]">
                        Create your account
                    </h1>

                    {error && (
                        <div
                            role="alert"
                            className="mt-4 border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[13px] text-[#B91C1C]"
                        >
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="mt-6 space-y-4">
                        {/* Name */}
                        <div>
                            <label
                                htmlFor="register-name"
                                className="block text-[13px] font-medium text-[#0D1025]"
                            >
                                Name
                            </label>
                            <input
                                id="register-name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Sadia Karim"
                                className="mt-1.5 h-11 w-full rounded-none border border-[#CBD5E1] bg-white px-3.5 text-[14px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="register-email"
                                className="block text-[13px] font-medium text-[#0D1025]"
                            >
                                Email
                            </label>
                            <input
                                id="register-email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                onBlur={() => setEmailTouched(true)}
                                placeholder="name@example.com"
                                className={cn(
                                    "mt-1.5 h-11 w-full rounded-none border bg-white px-3.5 text-[14px] text-[#0D1025] placeholder:text-[#94A3B8] focus:outline-none",
                                    isEmailInvalid
                                        ? "border-[#DC2626] focus:border-[#DC2626]"
                                        : "border-[#CBD5E1] focus:border-[#1E3CFF]"
                                )}
                            />
                            {isEmailInvalid && (
                                <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                                    <X className="size-3.5 shrink-0" />
                                    Enter a full email address, like name@example.com.
                                </p>
                            )}
                        </div>

                        {/* Profile Photo */}
                        <div>
                            <label
                                htmlFor="register-photo"
                                className="block text-[13px] font-medium text-[#0D1025]"
                            >
                                Profile photo
                            </label>
                            <div className="mt-1.5 flex items-center gap-2">
                                <input
                                    id="register-photo"
                                    type="url"
                                    value={photoUrl}
                                    onChange={(e) => setPhotoUrl(e.target.value)}
                                    placeholder="Paste an image link"
                                    className="h-11 min-w-0 flex-1 rounded-none border border-[#CBD5E1] bg-white px-3.5 text-[14px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                                />
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileUpload}
                                    className="hidden"
                                    aria-label="Upload profile photo"
                                />
                                <button
                                    type="button"
                                    disabled={uploading}
                                    onClick={() => fileInputRef.current?.click()}
                                    className={cn(
                                        buttonVariants({ variant: "outline" }),
                                        "h-11 shrink-0 rounded-none border-[#0D1025] bg-white px-5 text-[13.5px] font-semibold text-[#0D1025] hover:bg-[#0D1025] hover:text-white"
                                    )}
                                >
                                    {uploading ? "Uploading..." : "Upload"}
                                </button>
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="register-password"
                                className="block text-[13px] font-medium text-[#0D1025]"
                            >
                                Password
                            </label>
                            <input
                                id="register-password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a password"
                                className="mt-1.5 h-11 w-full rounded-none border border-[#CBD5E1] bg-white px-3.5 text-[14px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                            />

                            {/* Password Requirements Checklist */}
                            <ul className="mt-3 space-y-1.5">
                                {passwordChecks.map((rule) => (
                                    <li
                                        key={rule.label}
                                        className="flex items-center gap-2 text-[12.5px] text-[#334155]"
                                    >
                                        <span
                                            className={cn(
                                                "flex size-3.5 items-center justify-center border",
                                                rule.met
                                                    ? "border-[#166534] bg-[#166534] text-white"
                                                    : "border-[#64748B] bg-white"
                                            )}
                                        >
                                            {rule.met && <Check className="size-2.5 stroke-[3]" />}
                                        </span>
                                        <span>{rule.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Button
                            type="submit"
                            disabled={loading || googleLoading || uploading}
                            className="mt-2 h-11 w-full rounded-none bg-[#1E3CFF] text-[14px] font-medium text-white hover:bg-[#1630D9]"
                            style={{
                                clipPath:
                                    "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                            }}
                        >
                            {loading ? "Creating account..." : "Create account"}
                        </Button>
                    </form>

                    {/* Divider */}
                    <div className="my-5 flex items-center gap-3">
                        <span className="h-px flex-1 bg-[#E2E8F0]" />
                        <span className="text-[12.5px] text-[#64748B]">or</span>
                        <span className="h-px flex-1 bg-[#E2E8F0]" />
                    </div>

                    {/* Google OAuth */}
                    <button
                        type="button"
                        onClick={handleGoogleSignup}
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

                    <p className="mt-5 text-[12.5px] leading-[1.6] text-[#475569]">
                        Every new account starts as a Buyer. Already registered?{" "}
                        <Link
                            href="/login"
                            className="block font-medium text-[#1E3CFF] underline underline-offset-4 hover:text-[#1630D9] sm:inline"
                        >
                            Log in
                        </Link>
                    </p>
                </motion.div>
            </div>
        </main>
    );
}
