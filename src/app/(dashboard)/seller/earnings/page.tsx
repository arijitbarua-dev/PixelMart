"use client";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthlyData = [
    { net: 50, commission: 6 },
    { net: 60, commission: 7 },
    { net: 68, commission: 8 },
    { net: 78, commission: 9 },
    { net: 88, commission: 10 },
    { net: 99, commission: 11 },
    { net: 107, commission: 12 },
    { net: 116, commission: 13 },
    { net: 125, commission: 14 },
    { net: 143, commission: 16 },
    { net: 162, commission: 18 },
    { net: 194, commission: 21 },
];

const earningsHistory = [
    { month: "December 2026", sales: 156, gross: "৳215,300", commission: "৳21,530", net: "৳193,770" },
    { month: "November 2026", sales: 131, gross: "৳179,500", commission: "৳17,950", net: "৳161,550" },
    { month: "October 2026", sales: 118, gross: "৳159,300", commission: "৳15,930", net: "৳143,370" },
    { month: "September 2026", sales: 102, gross: "৳138,700", commission: "৳13,870", net: "৳124,830" },
    { month: "August 2026", sales: 97, gross: "৳129,000", commission: "৳12,900", net: "৳116,100" },
    { month: "July 2026", sales: 88, gross: "৳118,800", commission: "৳11,880", net: "৳106,920" },
];

export default function SellerEarnings() {
    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Earnings
            </h1>

            {/* 3-Column KPI Strip */}
            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
                <div className="p-6">
                    <p className="text-[12.5px] text-[#475569]">Total gross sales</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        ৳1,431,000
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#64748B]">
                        Verified paid orders in 2026
                    </p>
                </div>

                <div className="p-6">
                    <p className="text-[12.5px] text-[#475569]">Platform commission</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        ৳143,100
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#64748B]">
                        10% of each sale
                    </p>
                </div>

                <div className="bg-[#1E3CFF] p-6 text-white">
                    <p className="text-[12.5px] text-white/85">Estimated net earnings</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em]">
                        ৳1,287,900
                    </p>
                    <p className="mt-1.5 text-[12px] text-white/80">
                        90% of each sale
                    </p>
                </div>
            </div>

            {/* Stacked Bar Chart */}
            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="text-[16px] font-semibold text-[#0D1025]">
                    Net earnings and commission by month
                </h2>

                <div className="mt-3 flex items-center gap-5 text-[12px] text-[#475569]">
                    <span className="inline-flex items-center gap-2">
                        <span className="size-3 bg-[#1E3CFF]" />
                        Net earnings
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <span className="size-3 bg-[#D97706]" />
                        Commission
                    </span>
                </div>

                <div className="mt-6 flex h-56 items-end gap-2.5 border-b border-[#E2E8F0] pb-2 sm:gap-4">
                    {monthlyData.map((bar, i) => {
                        const netPct = Math.round((bar.net / 240) * 100);
                        const commPct = Math.round((bar.commission / 240) * 100);
                        const isLast = i === monthlyData.length - 1;

                        return (
                            <div
                                key={months[i]}
                                className="flex h-full flex-1 flex-col items-center justify-end"
                            >
                                {isLast && (
                                    <span className="mb-1 text-[11px] font-semibold text-[#0D1025]">
                                        215K
                                    </span>
                                )}
                                <div className="flex w-full max-w-[28px] flex-col">
                                    <div
                                        className="w-full bg-[#D97706]"
                                        style={{ height: `${Math.max(4, commPct * 2)}px` }}
                                    />
                                    <div
                                        className="w-full bg-[#1E3CFF]"
                                        style={{ height: `${Math.max(12, netPct * 2)}px` }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                    {months.map((m) => (
                        <span key={m} className="flex-1 text-center">
                            {m}
                        </span>
                    ))}
                </div>
            </section>

            {/* Earnings History Table */}
            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="text-[17px] font-semibold text-[#0D1025]">
                    Earnings history
                </h2>

                <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[580px] text-left text-[13px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                <th className="px-4 py-3">Month</th>
                                <th className="px-4 py-3 text-right">Paid sales</th>
                                <th className="px-4 py-3 text-right">Gross sales</th>
                                <th className="px-4 py-3 text-right">Commission</th>
                                <th className="px-4 py-3 text-right">Net earnings</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {earningsHistory.map((row) => (
                                <tr key={row.month} className="hover:bg-[#F8FAFC]">
                                    <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                        {row.month}
                                    </td>
                                    <td className="px-4 py-3.5 text-right text-[#1E293B]">
                                        {row.sales}
                                    </td>
                                    <td className="px-4 py-3.5 text-right text-[#1E293B]">
                                        {row.gross}
                                    </td>
                                    <td className="px-4 py-3.5 text-right text-[#475569]">
                                        {row.commission}
                                    </td>
                                    <td className="px-4 py-3.5 text-right font-semibold text-[#0D1025]">
                                        {row.net}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>Showing 6 of 12 months</span>
                    <div className="flex items-center gap-1.5">
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#94A3B8]">
                            Previous
                        </button>
                        <button type="button" className="bg-[#0D1025] px-3 py-1.5 font-semibold text-white">
                            1
                        </button>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            2
                        </button>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            Next
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
