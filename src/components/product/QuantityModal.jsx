import { useState, useEffect } from "react";
import { XMarkIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";

export default function QuantityModal({ isOpen, onClose, product, onConfirm }) {
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        if (isOpen) {
            setQuantity(1);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleDecrease = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const handleIncrease = () => {
        if (product.stock && quantity >= product.stock) return;
        setQuantity(quantity + 1);
    };

    const handleConfirm = () => {
        onConfirm(quantity);
        onClose();
    };

    const price = product.discount_price_try ?? product.price_try;
    const total = price * quantity;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-zinc-900">
                            Sepete Ekle
                        </h3>
                        <p className="text-sm text-zinc-600 mt-1 line-clamp-2">
                            {product.name}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="ml-2 p-2 hover:bg-zinc-100 rounded-lg transition-colors"
                    >
                        <XMarkIcon className="h-5 w-5 text-zinc-600" />
                    </button>
                </div>

                {/* Product Info */}
                <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-lg mb-6">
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
                        <p className="text-sm font-medium text-zinc-900 truncate">
                            {product.brand}
                        </p>
                        <p className="text-lg font-bold text-zinc-900">
                            {price.toLocaleString('tr-TR')} ₺
                        </p>
                        {product.stock && (
                            <p className="text-xs text-zinc-500">
                                Stok: {product.stock} adet
                            </p>
                        )}
                    </div>
                </div>

                {/* Quantity Selector */}
                <div className="mb-6">
                    <label className="block text-sm font-medium text-zinc-700 mb-3">
                        Adet Seçin
                    </label>
                    <div className="flex items-center justify-center gap-4">
                        <button
                            onClick={handleDecrease}
                            disabled={quantity <= 1}
                            className="w-12 h-12 rounded-xl border-2 border-zinc-300 flex items-center justify-center hover:bg-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <MinusIcon className="h-5 w-5 text-zinc-700" />
                        </button>
                        
                        <div className="w-24 h-12 rounded-xl border-2 border-zinc-300 flex items-center justify-center">
                            <span className="text-2xl font-bold text-zinc-900">
                                {quantity}
                            </span>
                        </div>

                        <button
                            onClick={handleIncrease}
                            disabled={product.stock && quantity >= product.stock}
                            className="w-12 h-12 rounded-xl border-2 border-zinc-300 flex items-center justify-center hover:bg-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            <PlusIcon className="h-5 w-5 text-zinc-700" />
                        </button>
                    </div>
                </div>

                {/* Total Price */}
                <div className="mb-6 p-4 bg-zinc-50 rounded-lg">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-zinc-600">Toplam Tutar</span>
                        <span className="text-2xl font-bold text-zinc-900">
                            {total.toLocaleString('tr-TR')} ₺
                        </span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-3 rounded-xl border-2 border-zinc-300 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
                    >
                        İptal
                    </button>
                    <button
                        onClick={handleConfirm}
                        className="flex-1 px-4 py-3 rounded-xl bg-black text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
                    >
                        Sepete Ekle
                    </button>
                </div>
            </div>
        </div>
    );
}
