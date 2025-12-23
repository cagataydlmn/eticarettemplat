import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

import categoriesData from "../data/dummydata_kategori.json";
import Footer from "./footer.jsx";
import CartToast from "./CartToast.jsx";

function useOutsideClick(refs, onOutside) {
    useEffect(() => {
        const handler = (e) => {
            const clickedInside = refs.some((r) => r.current && r.current.contains(e.target));
            if (!clickedInside) onOutside?.();
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, [refs, onOutside]);
}

export default function NavBar() {
    const navigate = useNavigate();

    const categories = categoriesData;

    const [mobileOpen, setMobileOpen] = useState(false);
    const [catOpen, setCatOpen] = useState(false);
    const [userOpen, setUserOpen] = useState(false);

    const [q, setQ] = useState("");

    const catRef = useRef(null);
    const userRef = useRef(null);

    useOutsideClick([catRef, userRef], () => {
        setCatOpen(false);
        setUserOpen(false);
    });

    const grouped = useMemo(() => {
        const parents = categories.filter((c) => c.parent_id === null);
        const childrenByParent = new Map();

        for (const c of categories) {
            if (c.parent_id !== null) {
                if (!childrenByParent.has(c.parent_id)) childrenByParent.set(c.parent_id, []);
                childrenByParent.get(c.parent_id).push(c);
            }
        }

        return parents
            .map((p) => ({
                ...p,
                children: (childrenByParent.get(p.id) || []).sort((a, b) =>
                    a.name.localeCompare(b.name, "tr")
                ),
            }))
            .sort((a, b) => a.name.localeCompare(b.name, "tr"));
    }, [categories]);

    const onSearch = (e) => {
        e.preventDefault();
        const term = q.trim();
        if (!term) return;
        navigate(`/arama?q=${encodeURIComponent(term)}`);
        setMobileOpen(false);
        setCatOpen(false);
        setUserOpen(false);
    };

    const user = {
        name: "Çağatay",
        email: "cagataydalaman@outlook.com",
    };

    return (
        <>
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-zinc-200">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex h-16 items-center justify-between gap-3">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2">
                            <div className="h-9 w-9 rounded-xl bg-black text-white grid place-items-center font-bold">
                                L
                            </div>
                            <span className="font-semibold text-zinc-900">Logo</span>
                        </Link>

                        {/* Desktop - Sol: Kategoriler + Linkler */}
                        <nav className="hidden lg:flex items-center gap-2">
                            {/* Kategoriler dropdown (click) */}
                            <div className="relative" ref={catRef}>
                                <button
                                    className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100"
                                    type="button"
                                    onClick={() => {
                                        setCatOpen((v) => !v);
                                        setUserOpen(false);
                                    }}
                                    aria-expanded={catOpen}
                                >
                                    Kategoriler <span className="text-zinc-500">▾</span>
                                </button>

                                {catOpen && (
                                    <div className="absolute left-0 top-full mt-2 w-[680px] rounded-2xl border border-zinc-200 bg-white shadow-xl p-4">
                                        <div className="grid grid-cols-3 gap-4">
                                            {grouped.map((p) => (
                                                <div key={p.id} className="rounded-xl p-2 hover:bg-zinc-50">
                                                    <Link
                                                        to={`/kategori/${p.slug}`}
                                                        onClick={() => setCatOpen(false)}
                                                        className="block text-sm font-semibold text-zinc-900"
                                                    >
                                                        {p.name}
                                                    </Link>

                                                    {p.children.length > 0 ? (
                                                        <div className="mt-2 space-y-1">
                                                            {p.children.map((ch) => (
                                                                <Link
                                                                    key={ch.id}
                                                                    to={`/kategori/${ch.slug}`}
                                                                    onClick={() => setCatOpen(false)}
                                                                    className="block text-sm text-zinc-600 hover:text-zinc-900"
                                                                >
                                                                    {ch.name}
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <p className="mt-2 text-xs text-zinc-500">Alt kategori yok</p>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <Link
                                to="/kampanyalar"
                                className="rounded-xl px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100"
                            >
                                Kampanyalar
                            </Link>
                          
                        </nav>

                        {/* Desktop - Orta: Search (Ara butonu yok) */}
                        <form
                            onSubmit={onSearch}
                            className="hidden md:flex items-center gap-2 flex-1 justify-center"
                        >
                            <div className="relative w-full max-w-md">
                                <input
                                    value={q}
                                    onChange={(e) => setQ(e.target.value)}
                                    placeholder="Ürün, marka, kategori ara..."
                                    className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900/20"
                                />
                                <div className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-zinc-400">
                                    ⌕
                                </div>
                            </div>
                        </form>

                        {/* Sağ: Kullanıcı dropdown */}
                        <div className="hidden lg:flex items-center gap-2">
                            <div className="relative" ref={userRef}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setUserOpen((v) => !v);
                                        setCatOpen(false);
                                    }}
                                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100"
                                    aria-expanded={userOpen}
                                >
                  <span className="h-7 w-7 rounded-lg bg-zinc-900 text-white grid place-items-center text-xs font-bold">
                    {user.name?.slice(0, 1)?.toUpperCase()}
                  </span>
                                    <span className="max-w-[140px] truncate">{user.name}</span>
                                    <span className="text-zinc-500">▾</span>
                                </button>

                                {userOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-zinc-200 bg-white shadow-xl overflow-hidden">
                                        <div className="p-3 border-b border-zinc-100">
                                            <div className="text-sm font-semibold text-zinc-900">{user.name}</div>
                                            <div className="text-xs text-zinc-500 truncate">{user.email}</div>
                                        </div>

                                        <div className="p-2">
                                            <Link
                                                to="/profil"
                                                onClick={() => setUserOpen(false)}
                                                className="block rounded-xl px-3 py-2 text-sm text-zinc-800 hover:bg-zinc-100"
                                            >
                                                Profilim
                                            </Link>
                                            <Link
                                                to="/siparisler"
                                                onClick={() => setUserOpen(false)}
                                                className="block rounded-xl px-3 py-2 text-sm text-zinc-800 hover:bg-zinc-100"
                                            >
                                                Siparişlerim
                                            </Link>
                                            <Link
                                                to="/favoriler"
                                                onClick={() => setUserOpen(false)}
                                                className="block rounded-xl px-3 py-2 text-sm text-zinc-800 hover:bg-zinc-100"
                                            >
                                                Favoriler
                                            </Link>
                                            <Link
                                                to="/sepet"
                                                onClick={() => setUserOpen(false)}
                                                className="block rounded-xl px-3 py-2 text-sm text-zinc-800 hover:bg-zinc-100"
                                            >
                                                Sepetim
                                            </Link>
                                            <Link
                                                to="/adresler"
                                                onClick={() => setUserOpen(false)}
                                                className="block rounded-xl px-3 py-2 text-sm text-zinc-800 hover:bg-zinc-100"
                                            >
                                                Adreslerim
                                            </Link>

                                            <div className="my-2 h-px bg-zinc-100" />

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setUserOpen(false);
                                                    navigate("/");
                                                }}
                                                className="w-full text-left rounded-xl px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                                            >
                                                Çıkış Yap
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Mobile button */}
                            <button
                                type="button"
                                className="lg:hidden rounded-xl border border-zinc-200 px-3 py-2 text-sm font-medium hover:bg-zinc-100"
                                onClick={() => setMobileOpen((v) => !v)}
                                aria-label="Menüyü aç/kapat"
                            >
                                {mobileOpen ? "✕" : "☰"}
                            </button>
                        </div>

                        {/* Mobile button (lg altı için) */}
                        <button
                            type="button"
                            className="lg:hidden rounded-xl border border-zinc-200 px-3 py-2 text-sm font-medium hover:bg-zinc-100"
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-label="Menüyü aç/kapat"
                        >
                            {mobileOpen ? "✕" : "☰"}
                        </button>
                    </div>

                    {/* Mobile panel */}
                    {mobileOpen && (
                        <div className="lg:hidden pb-4">
                            <form onSubmit={onSearch} className="flex items-center gap-2 pt-2">
                                <input
                                    value={q}
                                    onChange={(e) => setQ(e.target.value)}
                                    placeholder="Ara... (Enter)"
                                    className="flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900/20"
                                />
                            </form>

                            <div className="mt-3 space-y-2">
                                {/* User quick */}
                                <div className="rounded-2xl border border-zinc-200 bg-white p-3">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-xl bg-zinc-900 text-white grid place-items-center font-bold">
                                            {user.name?.slice(0, 1)?.toUpperCase()}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-sm font-semibold text-zinc-900 truncate">
                                                {user.name}
                                            </div>
                                            <div className="text-xs text-zinc-500 truncate">{user.email}</div>
                                        </div>
                                    </div>

                                    <div className="mt-3 grid grid-cols-2 gap-2">
                                        <Link
                                            to="/profil"
                                            onClick={() => setMobileOpen(false)}
                                            className="rounded-xl bg-zinc-50 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 text-center"
                                        >
                                            Profil
                                        </Link>
                                        <Link
                                            to="/siparisler"
                                            onClick={() => setMobileOpen(false)}
                                            className="rounded-xl bg-zinc-50 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 text-center"
                                        >
                                            Siparişler
                                        </Link>
                                        <Link
                                            to="/favoriler"
                                            onClick={() => setMobileOpen(false)}
                                            className="rounded-xl bg-zinc-50 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 text-center"
                                        >
                                            Favoriler
                                        </Link>
                                        <Link
                                            to="/adresler"
                                            onClick={() => setMobileOpen(false)}
                                            className="rounded-xl bg-zinc-50 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 text-center"
                                        >
                                            Adresler
                                        </Link>
                                    </div>
                                </div>

                                <Link
                                    to="/kampanyalar"
                                    onClick={() => setMobileOpen(false)}
                                    className="block rounded-xl px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100"
                                >
                                    Kampanyalar
                                </Link>
                                <Link
                                    to="/blog"
                                    onClick={() => setMobileOpen(false)}
                                    className="block rounded-xl px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100"
                                >
                                    Blog
                                </Link>

                                <div className="rounded-2xl border border-zinc-200 bg-white">
                                    <div className="px-3 py-2 text-xs font-semibold text-zinc-500">
                                        KATEGORİLER
                                    </div>
                                    <div className="divide-y divide-zinc-100">
                                        {grouped.map((p) => (
                                            <div key={p.id} className="px-3 py-2">
                                                <Link
                                                    to={`/kategori/${p.slug}`}
                                                    onClick={() => setMobileOpen(false)}
                                                    className="block text-sm font-semibold text-zinc-900"
                                                >
                                                    {p.name}
                                                </Link>

                                                {p.children.length > 0 && (
                                                    <div className="mt-2 grid grid-cols-2 gap-2">
                                                        {p.children.map((ch) => (
                                                            <Link
                                                                key={ch.id}
                                                                to={`/kategori/${ch.slug}`}
                                                                onClick={() => setMobileOpen(false)}
                                                                className="rounded-xl bg-zinc-50 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                                                            >
                                                                {ch.name}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-4 py-6">
                <Outlet />
            </main>
            <Footer/>
            <CartToast />
        </>
    );
}
