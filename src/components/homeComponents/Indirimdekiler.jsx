import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import productsData from "../../data/dummydata_urunler.json";
import ProductCard from "../product/productCard.jsx";

export default function Indirimdekiler() {
    const scrollerRef = useRef(null);

    const products = useMemo(() => {
        const list = Array.isArray(productsData) ? productsData : productsData?.products || [];

        // ✅ Sadece indirimli ürünler
        const discounted = list.filter(
            (p) => p.discount_price_try !== null && p.discount_price_try !== undefined
        );

        // İstersen burada sıralama ekleyebilirsin (ör: en büyük indirim oranı vs.)
        return discounted.slice(0, 16);
    }, []);

    const scrollByOne = (dir) => {
        const el = scrollerRef.current;
        if (!el) return;

        const firstCard = el.querySelector("[data-card='1']");
        if (!firstCard) {
            el.scrollBy({ left: dir * 320, behavior: "smooth" });
            return;
        }

        const cardW = firstCard.getBoundingClientRect().width;
        const gap = 16; // gap-4
        el.scrollBy({ left: dir * (cardW + gap), behavior: "smooth" });
    };

    // ✅ Hiç indirim yoksa section'ı göstermeyelim
    if (!products.length) return null;

    return (
        <section className="mt-10">
            {/* Header */}
            <div className="flex items-end justify-between gap-3">
                <h2 className="text-lg font-semibold text-zinc-900">İndirimdekiler</h2>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => scrollByOne(-1)}
                        className="rounded-xl border border-zinc-200 bg-white p-2 hover:bg-zinc-50"
                        aria-label="Geri"
                    >
                        <ChevronLeftIcon className="h-5 w-5 text-zinc-700" />
                    </button>

                    <button
                        type="button"
                        onClick={() => scrollByOne(1)}
                        className="rounded-xl border border-zinc-200 bg-white p-2 hover:bg-zinc-50"
                        aria-label="İleri"
                    >
                        <ChevronRightIcon className="h-5 w-5 text-zinc-700" />
                    </button>

                    <Link
                        to="/urunler?filter=discount"
                        className="ml-2 text-sm font-medium text-zinc-600 hover:text-zinc-900"
                    >
                        Tümünü gör →
                    </Link>
                </div>
            </div>

            {/* Slider */}
            <div className="mt-4 relative">
                <div
                    ref={scrollerRef}
                    className="
            -mx-4 px-4
            flex gap-4 overflow-x-auto pb-2
            scroll-smooth
            snap-x snap-mandatory
            lg:mx-0 lg:px-0
          "
                >
                    {products.map((p) => (
                        <ProductCard
                            key={p.id}
                            product={p}
                            className="w-[45%] sm:w-[44%] lg:w-[calc((100%-3rem)/4)]"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
