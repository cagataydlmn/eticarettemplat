import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearLastAdded } from "../store/cartSlice";
import { XMarkIcon, CheckCircleIcon, ShoppingCartIcon } from "@heroicons/react/24/outline";
import productsData from "../data/dummydata_urunler.json";

export default function CartToast() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const lastAdded = useSelector((s) => s.cart.lastAdded);
    const [isVisible, setIsVisible] = useState(false);
    const [product, setProduct] = useState(null);

    useEffect(() => {
        if (lastAdded) {
            // Ürün bilgisini bul
            const list = Array.isArray(productsData) ? productsData : productsData?.products || [];
            const foundProduct = list.find(p => p.id === lastAdded.id);
            
            if (foundProduct) {
                setProduct({ ...foundProduct, addedQuantity: lastAdded.quantity });
                setIsVisible(true);

                // 5 saniye sonra otomatik kapat
                const timer = setTimeout(() => {
                    handleClose();
                }, 5000);

                return () => clearTimeout(timer);
            }
        }
    }, [lastAdded]);

    const handleClose = () => {
        setIsVisible(false);
        setTimeout(() => {
            dispatch(clearLastAdded());
            setProduct(null);
        }, 300); // Animasyon bitene kadar bekle
    };

    const handleGoToCart = () => {
        handleClose();
        navigate("/sepet");
    };

    if (!isVisible || !product) return null;

    const price = product.discount_price_try ?? product.price_try;
    const total = price * product.addedQuantity;

    return (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
            <div className="bg-white rounded-2xl shadow-2xl border border-zinc-200 p-4 max-w-sm w-[380px]">
                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                        <CheckCircleIcon className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-zinc-900">
                            Sepete Eklendi!
                        </h3>
                        <p className="text-xs text-zinc-600 mt-0.5">
                            {product.addedQuantity} adet ürün sepetinize eklendi
                        </p>
                    </div>
                    <button
                        onClick={handleClose}
                        className="flex-shrink-0 p-1 hover:bg-zinc-100 rounded-lg transition-colors"
                    >
                        <XMarkIcon className="h-5 w-5 text-zinc-500" />
                    </button>
                </div>

                {/* Product Info */}
                <div className="flex gap-3 p-3 bg-zinc-50 rounded-lg mb-3">
                    <div className="w-16 h-16 rounded-lg bg-zinc-200 flex items-center justify-center flex-shrink-0">
                        {product.image ? (
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover rounded-lg"
                            />
                        ) : (
                            <span className="text-2xl">📦</span>
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-zinc-500 truncate">
                            {product.brand}
                        </p>
                        <p className="text-sm font-semibold text-zinc-900 line-clamp-2 mt-0.5">
                            {product.name}
                        </p>
                        <p className="text-sm font-bold text-zinc-900 mt-1">
                            {total.toLocaleString('tr-TR')} ₺
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                    <button
                        onClick={handleClose}
                        className="flex-1 px-4 py-2.5 rounded-lg border border-zinc-300 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
                    >
                        Alışverişe Devam
                    </button>
                    <button
                        onClick={handleGoToCart}
                        className="flex-1 px-4 py-2.5 rounded-lg bg-black text-sm font-semibold text-white hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                    >
                        <ShoppingCartIcon className="h-4 w-4" />
                        Sepete Git
                    </button>
                </div>

                {/* Progress Bar */}
                <div className="mt-3 h-1 bg-zinc-200 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-green-500 rounded-full animate-progress"
                        style={{ animation: "progress 5s linear" }}
                    />
                </div>
            </div>
        </div>
    );
}
