"use client";

import { useEffect, useState } from "react";
import {
    getSellerEarningsAction,
    type SellerEarningsResponse,
} from "@/lib/actions/seller.actions";

export default function SellerEarnings() {
    const [data, setData] = useState<SellerEarningsResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getSellerEarningsAction()
            .then(setData)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <div className="mx-auto max-w-6xl py-10 text-[14px] text-[#64748B]">Loading earnings...</div>;
    }

    if (error || !data) {
        return (
            <div className="mx-auto max-w-6xl space-y-4">
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    Earnings
                </h1>
                <div className="border border-[#FECACA] bg-[#FEF2F2] p-4 text-[13.5px] text-[#B91C1C]">
                    {error || "Failed to load earnings."}
                </div>
            </div>
        );
    }

    const maxBar = Math.max(
        1,
        ...data.monthlyBreakdown.map((m) => m.grossSales)
    );

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Earnings
            </h1>

            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
                <div className="p-6">
                    <p className="text-[12.5px] text-[#475569]">Total gross sales</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        ৳{data.totalGrossSales.toLocaleString()}
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#64748B]">
                        Verified paid orders
                    </p>
                </div>

                <div className="p-6">
                    <p className="text-[12.5px] text-[#475569]">Platform commission</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        ৳{data.platformCommission.toLocaleString()}
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#64748B]">
                        10% of each sale
                    </p>
                </div>

                <div className="bg-[#1E3CFF] p-6 text-white">
                    <p className="text-[12.5px] text-white/85">Estimated net earnings</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em]">
                        ৳{data.estimatedNetEarnings.toLocaleString()}
                    </p>
                    <p className="mt-1.5 text-[12px] text-white/80">
                        90% of each sale
                    </p>
                </div>
            </div>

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
                    {data.monthlyBreakdown.map((bar) => {
                        const netPx = bar.netEarnings > 0 ? Math.max(8, Math.round((bar.netEarnings / maxBar) * 180)) : 0;
                        const commPx = bar.commission > 0 ? Math.max(3, Math.round((bar.commission / maxBar) * 180)) : 0;
                        return (
                            <div
                                key={bar.month}
                                title={`${bar.month}: Net ৳${bar.netEarnings.toLocaleString()}`}
                                className="flex h-full flex-1 flex-col items-center justify-end"
                            >
                                <div className="flex w-full max-w-[28px] flex-col">
                                    <div className="w-full bg-[#D97706]" style={{ height: `${commPx}px` }} />
                                    <div className="w-full bg-[#1E3CFF]" style={{ height: `${netPx}px` }} />
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                    {data.monthlyBreakdown.map((m) => (
                        <span key={m.month} className="flex-1 text-center">
                            {m.month}
                        </span>
                    ))}
                </div>
            </section>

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
                            {data.monthlyBreakdown.map((row) => (
                                <tr key={row.month} className="hover:bg-[#F8FAFC]">
                                    <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                        {row.month}
                                    </td>
                                    <td className="px-4 py-3.5 text-right text-[#1E293B]">
                                        {row.paidSales}
                                    </td>
                                    <td className="px-4 py-3.5 text-right text-[#1E293B]">
                                        ৳{row.grossSales.toLocaleString()}
                                    </td>
                                    <td className="px-4 py-3.5 text-right text-[#475569]">
                                        ৳{row.commission.toLocaleString()}
                                    </td>
                                    <td className="px-4 py-3.5 text-right font-semibold text-[#0D1025]">
                                        ৳{row.netEarnings.toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}
