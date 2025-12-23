import {
    ArrowPathIcon,
    CreditCardIcon,
    TruckIcon,
    ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

export default function TrustBar() {
    const items = [
        {
            title: "Hızlı Kargo",
            desc: "Aynı gün kargo seçeneği",
            Icon: TruckIcon,
        },
        {
            title: "Kolay İade",
            desc: "14 gün içinde ücretsiz iade",
            Icon: ArrowPathIcon,
        },
        {
            title: "Güvenli Ödeme",
            desc: "3D Secure & şifreli işlem",
            Icon: CreditCardIcon,
        },
        {
            title: "Canlı Destek",
            desc: "Haftanın 7 günü destek",
            Icon: ChatBubbleLeftRightIcon,
        },
    ];

    return (
        <section className="mt-10">
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5">
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                    {items.map(({ title, desc, Icon }) => (
                        <div
                            key={title}
                            className="rounded-2xl border border-zinc-100 bg-zinc-50/60 p-3 sm:p-4 hover:bg-zinc-50 transition"
                        >
                            <div className="flex items-start gap-3">
                                <div className="h-11 w-11 rounded-2xl bg-white border border-zinc-200 grid place-items-center">
                                    <Icon className="h-6 w-6 text-zinc-800" />
                                </div>

                                <div className="min-w-0">
                                    <div className="text-sm font-semibold text-zinc-900">{title}</div>
                                    <div className="mt-0.5 text-xs text-zinc-600">{desc}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
