const benefits = [
    {
        title: "Secure purchases",
        description:
            "Payment is confirmed by our server before an order is marked as paid.",
        icon: (
            <svg viewBox="0 0 28 28" className="size-7" fill="none" aria-hidden="true">
                <rect x="9" y="4" width="10" height="4" fill="#1E3CFF" />
                <rect x="4" y="8" width="20" height="16" fill="#1E3CFF" />
                <rect x="12" y="13" width="4" height="5" fill="#FFFFFF" />
            </svg>
        ),
    },
    {
        title: "Instant downloads",
        description:
            "Your files open for download as soon as the payment clears.",
        icon: (
            <svg viewBox="0 0 28 28" className="size-7" fill="none" aria-hidden="true">
                <rect x="12" y="4" width="4" height="11" fill="#1E3CFF" />
                <rect x="8" y="11" width="12" height="4" fill="#1E3CFF" />
                <rect x="4" y="20" width="20" height="4" fill="#1E3CFF" />
            </svg>
        ),
    },
    {
        title: "Tools for creators",
        description:
            "Sellers keep 90% of each sale and see every order in their own dashboard.",
        icon: (
            <svg viewBox="0 0 28 28" className="size-7" fill="none" aria-hidden="true">
                <rect x="4" y="18" width="4" height="6" fill="#1E3CFF" />
                <rect x="10" y="14" width="4" height="10" fill="#1E3CFF" />
                <rect x="16" y="10" width="4" height="14" fill="#1E3CFF" />
                <rect x="22" y="5" width="4" height="19" fill="#1E3CFF" />
            </svg>
        ),
    },
    {
        title: "Clear product details",
        description:
            "File type, file size, previews and buyer reviews are on every product page.",
        icon: (
            <svg viewBox="0 0 28 28" className="size-7" fill="none" aria-hidden="true">
                <rect x="4" y="6" width="4" height="4" fill="#1E3CFF" />
                <rect x="11" y="6" width="13" height="4" fill="#1E3CFF" />
                <rect x="4" y="13" width="4" height="4" fill="#1E3CFF" />
                <rect x="11" y="13" width="13" height="4" fill="#1E3CFF" />
                <rect x="4" y="20" width="4" height="4" fill="#1E3CFF" />
                <rect x="11" y="20" width="13" height="4" fill="#1E3CFF" />
            </svg>
        ),
    },
];

export default function WhyChoosePixelMartSection() {
    return (
        <section className="w-full bg-[#F5F7FB] py-14 font-sans sm:py-16 lg:py-20">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
                {/* Left Heading */}
                <div className="lg:col-span-4">
                    <h2 className="text-[26px] leading-[1.15] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[32px]">
                        Why choose PixelMart
                    </h2>
                    <p className="mt-3.5 max-w-xs text-[14px] leading-[1.6] text-[#4B5565]">
                        You should know what you are buying, and creators should know what
                        they earn.
                    </p>
                </div>

                {/* Right 2x2 Feature Grid */}
                <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
                    {benefits.map((item) => (
                        <div key={item.title}>
                            <div>{item.icon}</div>
                            <h3 className="mt-3.5 text-[16px] font-semibold tracking-[-0.01em] text-[#0D1025]">
                                {item.title}
                            </h3>
                            <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4B5565]">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
