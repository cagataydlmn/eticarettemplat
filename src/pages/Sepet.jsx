import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity, clearCart } from "../store/cartSlice";
import { TrashIcon, ShoppingBagIcon } from "@heroicons/react/24/outline";
import productsData from "../data/dummydata_urunler.json";

// Görsel yolunu düzelt
const fixImagePath = (path) => {
    if (!path) return null;
    return path.replace(/^public\//, '/');
};

export default function Sepet() {
    const dispatch = useDispatch();
    const cartItems = useSelector((s) => s.cart.items);

    const { products, total } = useMemo(() => {
        const list = Array.isArray(productsData) ? productsData : productsData?.products || [];
        if (!cartItems?.length) return { products: [], total: 0 };

        const products = cartItems.map(item => {
            const product = list.find(p => p.id === item.id);
            return { ...product, quantity: item.quantity };
        }).filter(p => p.id);

        const total = products.reduce((sum, p) => {
            const price = p.discount_price_try || p.price_try;
            return sum + (price * p.quantity);
        }, 0);

        return { products, total };
    }, [cartItems]);

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };

    const handleUpdateQuantity = (id, newQuantity) => {
        if (newQuantity > 0) {
            dispatch(updateQuantity({ id, quantity: newQuantity }));
        }
    };

    const handleClearCart = () => {
        if (window.confirm("Sepeti temizlemek istediğinize emin misiniz?")) {
            dispatch(clearCart());
        }
    };

    return (
        <section className="min-h-screen bg-zinc-50">
            <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900">
                        Sepetim {cartItems?.length > 0 && `(${cartItems.length})`}
                    </h1>
                    <Link 
                        to="/" 
                        className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                        <ShoppingBagIcon className="h-4 w-4" />
                        Alışverişe devam et
                    </Link>
                </div>

                {!cartItems?.length ? (
                    <div className="rounded-2xl border border-zinc-200 bg-white p-8 sm:p-12 text-center">
                        <div className="text-6xl mb-4">🛒</div>
                        <div className="text-xl font-semibold text-zinc-900">Sepetiniz boş</div>
                        <div className="mt-2 text-sm text-zinc-600">
                            Ürün eklemek için alışverişe başlayın.
                        </div>
                        <Link
                            to="/"
                            className="inline-flex mt-6 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
                        >
                            Ana sayfaya dön
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Ürünler Listesi */}
                        <div className="lg:col-span-2 space-y-4">
                            <div className="flex justify-between items-center mb-4 bg-white rounded-lg p-3 border border-zinc-200">
                                <span className="text-sm font-medium text-zinc-700">
                                    {cartItems.length} ürün
                                </span>
                                <button
                                    onClick={handleClearCart}
                                    className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
                                >
                                    <TrashIcon className="h-4 w-4" />
                                    Sepeti Temizle
                                </button>
                            </div>

                            {products.map((product) => {
                                const price = product.discount_price_try || product.price_try;
                                const oldPrice = product.discount_price_try ? product.price_try : null;
                                const imageUrl = fixImagePath(product.gorsel);

                                return (
                                    <div
                                        key={product.id}
                                        className="rounded-xl border border-zinc-200 bg-white p-3 sm:p-4 shadow-sm hover:shadow-md transition-shadow"
                                    >
                                        <div className="flex gap-3 sm:gap-4">
                                            {/* Görsel */}
                                            <Link 
                                                to={`/urun/${product.slug}`}
                                                className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-zinc-100 flex-shrink-0 overflow-hidden"
                                            >
                                                {imageUrl ? (
                                                    <img 
                                                        src={imageUrl} 
                                                        alt={product.name}
                                                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-2xl">
                                                        📦
                                                    </div>
                                                )}
                                            </Link>

                                            {/* İçerik */}
                                            <div className="flex-1 min-w-0 flex flex-col">
                                                <div className="flex-1">
                                                    <Link 
                                                        to={`/urun/${product.slug}`}
                                                        className="font-semibold text-sm sm:text-base text-zinc-900 hover:text-blue-600 line-clamp-2"
                                                    >
                                                        {product.name}
                                                    </Link>
                                                    {product.brand && (
                                                        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                                                            {product.brand}
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Mobil: Fiyat ve Miktar alt alta */}
                                                <div className="mt-3 space-y-2">
                                                    {/* Fiyat Bilgisi */}
                                                    <div className="flex items-center justify-between">
                                                        <div>
                                                            <div className="font-bold text-base sm:text-lg text-zinc-900">
                                                                {(price * product.quantity).toLocaleString('tr-TR')} ₺
                                                            </div>
                                                            {oldPrice && (
                                                                <div className="text-xs text-zinc-400 line-through">
                                                                    {(oldPrice * product.quantity).toLocaleString('tr-TR')} ₺
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="text-xs text-zinc-500 text-right">
                                                            {price.toLocaleString('tr-TR')} ₺<br/>/ adet
                                                        </div>
                                                    </div>

                                                    {/* Miktar ve Kaldır */}
                                                    <div className="flex items-center justify-between gap-2">
                                                        <div className="flex items-center border border-zinc-300 rounded-lg overflow-hidden">
                                                            <button
                                                                onClick={() => handleUpdateQuantity(product.id, product.quantity - 1)}
                                                                className="px-3 py-1.5 sm:px-4 sm:py-2 hover:bg-zinc-100 transition-colors font-semibold text-base"
                                                                disabled={product.quantity <= 1}
                                                            >
                                                                −
                                                            </button>
                                                            <span className="px-3 sm:px-4 py-1.5 sm:py-2 border-x border-zinc-300 min-w-[2.5rem] sm:min-w-[3rem] text-center font-medium">
                                                                {product.quantity}
                                                            </span>
                                                            <button
                                                                onClick={() => handleUpdateQuantity(product.id, product.quantity + 1)}
                                                                className="px-3 py-1.5 sm:px-4 sm:py-2 hover:bg-zinc-100 transition-colors font-semibold text-base"
                                                            >
                                                                +
                                                            </button>
                                                        </div>

                                                        <button
                                                            onClick={() => handleRemove(product.id)}
                                                            className="flex items-center gap-1 text-xs sm:text-sm text-red-600 hover:text-red-700 font-medium px-2 py-1 hover:bg-red-50 rounded transition-colors"
                                                        >
                                                            <TrashIcon className="h-4 w-4" />
                                                            <span className="hidden sm:inline">Kaldır</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Sipariş Özeti */}
                        <div className="lg:col-span-1">
                            <div className="rounded-xl border border-zinc-200 bg-white p-4 sm:p-6 lg:sticky lg:top-4 shadow-sm">
                                <h2 className="font-bold text-lg text-zinc-900 mb-4">
                                    Sipariş Özeti
                                </h2>

                                <div className="space-y-3 mb-4 pb-4 border-b border-zinc-200">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-600">Ara Toplam</span>
                                        <span className="font-medium text-zinc-900">
                                            {total.toLocaleString('tr-TR')} ₺
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-600">Kargo</span>
                                        <span className="font-medium text-green-600">Ücretsiz</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center mb-6">
                                    <span className="font-bold text-zinc-900">Toplam</span>
                                    <span className="font-bold text-xl sm:text-2xl text-zinc-900">
                                        {total.toLocaleString('tr-TR')} ₺
                                    </span>
                                </div>

                                <button className="w-full rounded-xl bg-black px-6 py-3.5 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors shadow-lg hover:shadow-xl">
                                    Siparişi Tamamla
                                </button>

                                <div className="mt-4 text-xs text-zinc-500 text-center space-y-1">
                                    <div>🔒 Güvenli ödeme</div>
                                    <div>↩️ 14 gün iade garantisi</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
