import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

const purchasedItems = [
    {
        title: "Dokan storefront template",
        meta: "Nodi Studio, ZIP, 48 MB",
        price: "৳1,900",
        commission: "৳190",
        sellerEarns: "৳1,710",
        bg: "#DCE5FF",
    },
    {
        title: "Express auth starter",
        meta: "Stackbari, ZIP, 6 MB",
        price: "৳1,200",
        commission: "৳120",
        sellerEarns: "৳1,080",
        bg: "#B8EBD0",
    },
];

const activityLog = [
    { label: "Order placed", time: "28 Dec 2026, 4:12 PM" },
    { label: "Sent to SSLCommerz", time: "28 Dec 2026, 4:12 PM" },
    { label: "Payment confirmed by our server", time: "28 Dec 2026, 4:13 PM" },
    { label: "Downloads opened for the buyer", time: "28 Dec 2026, 4:13 PM" },
];

export default function AdminOrderDetailPage() {
    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        Order PM-10482
                    </h1>
                    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                        <Check className="size-3" />
                        Completed
                    </span>
                </div>

                <Link
                    href="/admin/orders"
                    className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                >
                    Back to Orders
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left Column */}
                <div className="space-y-6 lg:col-span-7">
                    {/* Purchased Products */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">
                            Purchased products
                        </h2>

                        <div className="mt-4 overflow-x-auto">
                            <table className="w-full min-w-[480px] text-left text-[13px]">
                                <thead>
                                    <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                        <th className="px-3.5 py-2.5">Product</th>
                                        <th className="px-3.5 py-2.5 text-right">Price</th>
                                        <th className="px-3.5 py-2.5 text-right">Commission</th>
                                        <th className="px-3.5 py-2.5 text-right">Seller earns</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E2E8F0]">
                                    {purchasedItems.map((item) => (
                                        <tr key={item.title}>
                                            <td className="px-3.5 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className="h-9 w-12 shrink-0 border border-[#E2E8F0]"
                                                        style={{ backgroundColor: item.bg }}
                                                    />
                                                    <div>
                                                        <p className="font-semibold text-[#0D1025]">
                                                            {item.title}
                                                        </p>
                                                        <p className="text-[11.5px] text-[#64748B]">
                                                            {item.meta}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-3.5 py-3.5 text-right text-[#1E293B]">
                                                {item.price}
                                            </td>
                                            <td className="px-3.5 py-3.5 text-right text-[#475569]">
                                                {item.commission}
                                            </td>
                                            <td className="px-3.5 py-3.5 text-right font-semibold text-[#0D1025]">
                                                {item.sellerEarns}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 text-[13px]">
                            <div className="flex items-center justify-between text-[#475569]">
                                <span>Subtotal</span>
                                <span className="font-medium text-[#0D1025]">৳3,900</span>
                            </div>
                            <div className="flex items-center justify-between text-[#475569]">
                                <span>Applicable discount</span>
                                <span className="font-medium text-[#0D1025]">-৳800</span>
                            </div>
                            <div className="flex items-center justify-between border-t border-[#0D1025] pt-3">
                                <span className="font-semibold text-[#0D1025]">Final amount</span>
                                <span className="text-[20px] font-bold text-[#0D1025]">
                                    ৳3,100
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* Order Activity */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">
                            Order activity
                        </h2>

                        <ul className="mt-4 divide-y divide-[#E2E8F0]">
                            {activityLog.map((step) => (
                                <li
                                    key={step.label}
                                    className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0 text-[13px]"
                                >
                                    <span className="flex items-center gap-3 font-medium text-[#0D1025]">
                                        <span className="size-2 shrink-0 bg-[#1E3CFF]" />
                                        {step.label}
                                    </span>
                                    <span className="text-[12px] text-[#64748B]">
                                        {step.time}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                {/* Right Column */}
                <div className="space-y-6 lg:col-span-5">
                    {/* Buyer */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Buyer</h2>

                        <div className="mt-4 flex items-center gap-3">
                            <div className="flex size-10 shrink-0 items-center justify-center bg-[#C7D2FE] text-[12px] font-bold text-[#0D1025]">
                                SK
                            </div>
                            <div>
                                <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                    Sadia Karim
                                </p>
                                <p className="text-[12px] text-[#64748B]">sadia@example.com</p>
                            </div>
                        </div>

                        <Link
                            href="/admin/users/sadia-karim"
                            className={cn(
                                buttonVariants({ variant: "outline" }),
                                "mt-4 h-10 w-full rounded-none border-[#0D1025] bg-white text-[13px] font-medium text-[#0D1025]"
                            )}
                        >
                            View buyer
                        </Link>
                    </section>

                    {/* Payment */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Payment</h2>

                        <dl className="mt-4 space-y-3 text-[13px]">
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Payment status</dt>
                                <dd>
                                    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#166534]">
                                        <Check className="size-3" />
                                        Paid
                                    </span>
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Transaction ID</dt>
                                <dd className="font-semibold text-[#0D1025]">TXN-8F3A21C7</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Gateway</dt>
                                <dd className="font-semibold text-[#0D1025]">SSLCommerz</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Amount confirmed</dt>
                                <dd className="font-semibold text-[#0D1025]">৳3,100</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Validation date</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    28 Dec 2026, 4:13 PM
                                </dd>
                            </div>
                        </dl>

                        <Link
                            href="/admin/payments"
                            className={cn(
                                buttonVariants({ variant: "outline" }),
                                "mt-5 h-10 w-full rounded-none border-[#0D1025] bg-white text-[13px] font-medium text-[#0D1025]"
                            )}
                        >
                            Open payment record
                        </Link>

                        <p className="mt-3 text-[11.5px] leading-[1.5] text-[#64748B]">
                            Only the payment gateway can mark an order as paid. It cannot be changed by hand.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}

