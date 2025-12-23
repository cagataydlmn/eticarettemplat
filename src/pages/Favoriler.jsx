import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import productsData from "../data/dummydata_urunler.json";
import ProductCard from "../components/product/productCard.jsx";

export default function Favoriler() {
    const ids = useSelector((s) => s.wishlist.ids);

    const products = useMemo(() => {
        const list = Array.isArray(productsData) ? productsData : productsData?.products || [];
        if (!ids?.length) return [];
        const set = new Set(ids);
        return list.filter((p) => set.has(p.id));
    }, [ids]);

    return (
        <section>
            <div className="flex items-end justify-between gap-3">
                <h1 className="text-xl font-semibold text-zinc-900">Favorilerim</h1>

                <Link to="/urunler" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">
                    Alışverişe devam et →
                </Link>
            </div>

            {!ids?.length ? (
                <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
                    <div className="text-sm font-semibold text-zinc-900">Favorilerin boş</div>
                    <div className="mt-1 text-sm text-zinc-600">
                        Beğendiğin ürünleri kalbe basarak buraya ekleyebilirsin.
                    </div>
                    <Link
                        to="/"
                        className="inline-flex mt-4 rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-900"
                    >
                        Ana sayfaya dön
                    </Link>
                </div>
            ) : (
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {products.map((p) => (
                        <ProductCard key={p.id} product={p} className="w-full" />
                    ))}
                </div>
            )}
        </section>
    );
}
