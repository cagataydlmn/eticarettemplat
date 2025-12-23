import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  HeartIcon as HeartOutline, 
  ShoppingCartIcon, 
  StarIcon,
  ChevronLeftIcon,
  TruckIcon,
  ShieldCheckIcon,
  ArrowPathIcon
} from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid, StarIcon as StarSolid } from "@heroicons/react/24/solid";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../store/wishListSlice";
import { addToCart } from "../store/cartSlice";
import CartToast from "../components/CartToast";

// Dummy data import
import productsData from "../data/dummydata_urunler.json";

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
  // "public/" ile başlıyorsa kaldır, "/" ile başlat
  return path.replace(/^public\//, '/');
};

export default function UrunDetay() {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const wishlistIds = useSelector((s) => s.wishlist.ids);
  
  // Ürünü bul
  const product = productsData.find(p => p.slug === slug);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showToast, setShowToast] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-zinc-900 mb-4">Ürün bulunamadı</h1>
          <Link to="/" className="text-blue-600 hover:underline">Ana sayfaya dön</Link>
        </div>
      </div>
    );
  }

  const liked = wishlistIds.includes(product.id);
  const price = product.discount_price_try ?? product.price_try;
  const oldPrice = product.discount_price_try ? product.price_try : null;
  const discountPercent = oldPrice ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
  
  // Görsel - yolu düzelt
  const productImage = fixImagePath(product.gorsel);

  const handleAddToCart = () => {
    dispatch(addToCart({ id: product.id, quantity }));
    setShowToast(true);
  };

  const handleQuantityChange = (delta) => {
    const newQty = quantity + delta;
    if (newQty >= 1 && newQty <= product.stock) {
      setQuantity(newQty);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-zinc-600 hover:text-zinc-900 flex items-center gap-1">
              <ChevronLeftIcon className="h-4 w-4" />
              Ana Sayfa
            </Link>
            <span className="text-zinc-400">/</span>
            <span className="text-zinc-900 font-medium truncate">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Sol: Görsel */}
          <div className="space-y-4">
            {/* Ana Görsel */}
            <div className="aspect-square bg-white rounded-2xl overflow-hidden border border-zinc-200 shadow-sm">
              {productImage ? (
                <img
                  src={productImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-400">
                  <div className="text-center">
                    <ShoppingCartIcon className="h-16 w-16 mx-auto mb-2" />
                    <p>Görsel yok</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sağ: Ürün Bilgileri */}
          <div className="space-y-6">
            {/* Marka & Başlık */}
            <div>
              {product.brand && (
                <div className="text-sm font-semibold text-blue-600 mb-2">{product.brand}</div>
              )}
              <h1 className="text-3xl font-bold text-zinc-900">{product.name}</h1>
              <p className="text-sm text-zinc-500 mt-1">SKU: {product.sku}</p>
            </div>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    i < Math.floor(product.rating) ? (
                      <StarSolid key={i} className="h-5 w-5 text-yellow-400" />
                    ) : (
                      <StarIcon key={i} className="h-5 w-5 text-zinc-300" />
                    )
                  ))}
                </div>
                <span className="text-sm font-medium">{product.rating}</span>
                {product.review_count && (
                  <span className="text-sm text-zinc-500">({product.review_count} değerlendirme)</span>
                )}
              </div>
            )}

            {/* Fiyat */}
            <div className="bg-zinc-100 rounded-xl p-4">
              <div className="flex items-baseline gap-3">
                <div className="text-4xl font-bold text-zinc-900">
                  {formatTRY(price)} ₺
                </div>
                {oldPrice && (
                  <>
                    <div className="text-xl text-zinc-400 line-through">
                      {formatTRY(oldPrice)} ₺
                    </div>
                    <div className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded">
                      %{discountPercent} İndirim
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Stok Durumu */}
            <div className="flex items-center gap-2">
              {product.stock > 0 ? (
                <>
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium text-green-600">
                    Stokta ({product.stock} adet)
                  </span>
                </>
              ) : (
                <>
                  <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  <span className="text-sm font-medium text-red-600">Stokta yok</span>
                </>
              )}
            </div>

            {/* Miktar Seçici */}
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">Miktar</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="h-10 w-10 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    if (val >= 1 && val <= product.stock) setQuantity(val);
                  }}
                  className="h-10 w-20 text-center border border-zinc-300 rounded-lg font-semibold"
                  min="1"
                  max={product.stock}
                />
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stock}
                  className="h-10 w-10 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-50 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Aksiyon Butonları */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-4 rounded-xl font-semibold hover:bg-zinc-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCartIcon className="h-5 w-5" />
                Sepete Ekle
              </button>
              <button
                onClick={() => dispatch(toggleWishlist(product.id))}
                className={`h-14 w-14 rounded-xl border-2 flex items-center justify-center transition ${
                  liked
                    ? "border-red-500 bg-red-50"
                    : "border-zinc-300 bg-white hover:border-red-500 hover:bg-red-50"
                }`}
                aria-label={liked ? "Favorilerden çıkar" : "Favorilere ekle"}
              >
                {liked ? (
                  <HeartSolid className="h-6 w-6 text-red-500" />
                ) : (
                  <HeartOutline className="h-6 w-6 text-zinc-700" />
                )}
              </button>
            </div>

            {/* Özellikler */}
            {product.attributes && Object.keys(product.attributes).length > 0 && (
              <div className="bg-white rounded-xl border border-zinc-200 p-4">
                <h3 className="font-semibold text-zinc-900 mb-3">Ürün Özellikleri</h3>
                <div className="space-y-2">
                  {Object.entries(product.attributes).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-zinc-600 capitalize">
                        {key.replace(/_/g, " ")}:
                      </span>
                      <span className="font-medium text-zinc-900">
                        {typeof value === "boolean" ? (value ? "Evet" : "Hayır") : value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Avantajlar */}
            <div className="bg-white rounded-xl border border-zinc-200 p-4 space-y-3">
              <div className="flex items-start gap-3">
                <TruckIcon className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-zinc-900">Ücretsiz Kargo</p>
                  <p className="text-sm text-zinc-500">500 ₺ ve üzeri alışverişlerde</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ArrowPathIcon className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-zinc-900">Kolay İade</p>
                  <p className="text-sm text-zinc-500">14 gün içinde ücretsiz iade</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheckIcon className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-zinc-900">Güvenli Ödeme</p>
                  <p className="text-sm text-zinc-500">SSL sertifikası ile korumalı</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Etiketler */}
        {product.tags && product.tags.length > 0 && (
          <div className="mt-8 bg-white rounded-xl border border-zinc-200 p-6">
            <h3 className="font-semibold text-zinc-900 mb-3">Etiketler</h3>
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-zinc-100 text-zinc-700 text-sm rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <CartToast isOpen={showToast} onClose={() => setShowToast(false)} />
    </div>
  );
}
