import { useState } from "react";
import { Link } from "react-router-dom";
import { PhotoIcon, HeartIcon as HeartOutline, ShoppingCartIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../../store/wishListSlice";
import { addToCart } from "../../store/cartSlice";
import QuantityModal from "./QuantityModal";

const formatTRY = (n) => {
    if (n === null || n === undefined) return "";
    try {
        return new Intl.NumberFormat("tr-TR").format(Number(n));
    } catch {
        return String(n);
    }
};

// Görsel yolunu düzelt
const fixImagePath = (path) => {
    if (!path) return null;
    return path.replace(/^public\//, '/');
};

export default function ProductCard({ product, className = "" }) {
    const dispatch = useDispatch();
    const ids = useSelector((s) => s.wishlist.ids);
    const liked = ids.includes(product.id);
    const [showQuantityModal, setShowQuantityModal] = useState(false);

    const price = product.discount_price_try ?? product.price_try;
    const oldPrice = product.discount_price_try ? product.price_try : null;
    
    // gorsel alanını kullan ve yolu düzelt
    const imageUrl = fixImagePath(product.gorsel || product.image);

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setShowQuantityModal(true);
    };

    const handleConfirmAdd = (quantity) => {
        dispatch(addToCart({ id: product.id, quantity }));
    };

    return (
        <>
            <Link
                to={`/urun/${product.slug}`}
                data-card="1"
                className={`
        snap-start
        flex-shrink-0
        group
        rounded-xl sm:rounded-2xl border border-zinc-200 bg-white
        hover:shadow-md hover:border-zinc-300 transition
        overflow-hidden
        relative
        flex flex-col
        ${className}
      `}
            >
                {/* Favori butonu */}
                <button
                    type="button"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        dispatch(toggleWishlist(product.id));
                    }}
                    className="
          absolute z-10 top-1 right-1 sm:right-3
          h-8 w-8 sm:h-10 sm:w-10 rounded-full
          bg-white/90 backdrop-blur
          border border-zinc-200
          grid place-items-center
          hover:bg-white
          shadow-sm
        "
                    aria-label={liked ? "Favorilerden çıkar" : "Favorilere ekle"}
                    title={liked ? "Favorilerden çıkar" : "Favorilere ekle"}
                >
                    {liked ? (
                        <HeartSolid className="h-4 w-4 sm:h-5 sm:w-5 text-red-500" />
                    ) : (
                        <HeartOutline className="h-4 w-4 sm:h-5 sm:w-5 text-zinc-800" />
                    )}
                </button>

                {/* Image */}
                <div className="aspect-square bg-zinc-100 relative">
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={product.name}
                            className="h-full w-full object-cover group-hover:scale-105 transition"
                            loading="lazy"
                        />
                    ) : (
                        <div className="h-full w-full flex flex-col items-center justify-center text-zinc-400">
                            <PhotoIcon className="h-8 w-8 sm:h-10 sm:w-10 mb-1 sm:mb-2" />
                            <span className="text-xs hidden sm:block">Görsel yok</span>
                        </div>
                    )}

                    {/* Rating - sadece tablet ve üstünde göster */}
                    {product.rating && (
                        <div className="hidden sm:flex absolute top-2 left-2 rounded-lg bg-white/90 px-2 py-1 text-xs font-medium text-zinc-900 shadow">
                            ⭐ {product.rating}
                            {product.review_count ? (
                                <span className="text-zinc-500"> ({product.review_count})</span>
                            ) : null}
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-2 sm:p-3 flex flex-col flex-1">
                    {/* Marka - sadece tablet ve üstünde */}
                    {product.brand && (
                        <div className="hidden sm:block text-xs font-medium text-zinc-500 truncate">{product.brand}</div>
                    )}

                    {/* Ürün Adı */}
                    <div className="text-xs sm:text-sm font-medium text-zinc-900 line-clamp-2 leading-tight">
                        {product.name}
                    </div>

                    {/* Fiyat */}
                    <div className="mt-1.5 sm:mt-2 flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2">
                        <div className="text-sm sm:text-base font-bold text-zinc-900">
                            {formatTRY(price)} ₺
                        </div>
                        {oldPrice && (
                            <div className="text-xs sm:text-sm text-zinc-400 line-through">
                                {formatTRY(oldPrice)} ₺
                            </div>
                        )}
                    </div>

                    {/* SKU ve Stok - sadece tablet ve üstünde */}
                    <div className="hidden sm:flex mt-2 items-center justify-between text-xs text-zinc-500">
                        <span className="truncate">{product.sku}</span>
                        {typeof product.stock === "number" && <span>Stok: {product.stock}</span>}
                    </div>

                    {/* Boşluk - butonu en alta iter */}
                    <div className="flex-1"></div>

                    {/* Sepete Ekle Butonu */}
                    <button
                        onClick={handleAddToCart}
                        className="mt-2 sm:mt-3 w-full flex items-center justify-center gap-1 sm:gap-2 rounded-lg bg-black px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
                    >
                        <ShoppingCartIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline">Sepete Ekle</span>
                        <span className="sm:hidden">Sepet</span>
                    </button>
                </div>
            </Link>

            <QuantityModal
                isOpen={showQuantityModal}
                onClose={() => setShowQuantityModal(false)}
                product={product}
                onConfirm={handleConfirmAdd}
            />
        </>
    );
}
