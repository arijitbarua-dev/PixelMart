import Link from "next/link";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Explore Products", href: "/products" },
    { label: "Become a Seller", href: "/become-a-seller" },
    { label: "About", href: "/about" },
];

const helpAndLegalLinks = [
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms" },
];

const socialLinks = [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "X", href: "https://x.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
];

export default function Footer() {
    return (
        <footer className="w-full bg-[#0D1025] font-sans text-white">
            <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
                    {/* Brand Column */}
                    <div className="sm:col-span-2 lg:col-span-5">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <svg
                                width="26"
                                height="26"
                                viewBox="0 0 26 26"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                <rect x="2" y="2" width="5" height="22" fill="#FFFFFF" />
                                <rect x="7" y="2" width="13" height="5" fill="#FFFFFF" />
                                <rect x="15" y="7" width="5" height="7" fill="#FFFFFF" />
                                <rect x="7" y="14" width="13" height="5" fill="#FFFFFF" />
                                <rect x="15" y="20" width="4" height="4" fill="#6B84FF" />
                            </svg>
                            <span className="font-sans text-[19px] font-bold tracking-[-0.02em] text-white">
                                PixelMart
                            </span>
                        </Link>
                        <p className="mt-4 max-w-xs text-[13.5px] leading-[1.65] text-[#9BA3B8]">
                            A marketplace where independent creators sell digital products and
                            customers download them securely.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-white">
                            Quick links
                        </h3>
                        <ul className="mt-4 space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-[13.5px] text-[#9BA3B8] transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Help and Legal */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-white">
                            Help and legal
                        </h3>
                        <ul className="mt-4 space-y-3">
                            {helpAndLegalLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-[13.5px] text-[#9BA3B8] transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="lg:col-span-3">
                        <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-white">
                            Contact
                        </h3>
                        <div className="mt-4 space-y-3 text-[13.5px] text-[#9BA3B8]">
                            <p>[your support email]</p>
                            <p>[your phone number]</p>
                            <div className="flex flex-wrap items-center gap-4 pt-1">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[13px] font-medium text-[#E2E8F0] underline underline-offset-4 transition-colors hover:text-white"
                                    >
                                        {social.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Divider & Copyright */}
                <div className="mt-12 border-t border-white/10 pt-6">
                    <p className="text-[12.5px] text-[#8B93A7]">
                        © 2026 PixelMart. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
