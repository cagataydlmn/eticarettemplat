const CART_KEY = "eticaret_cart";

export function saveCart(items) {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (error) {
        console.error("Sepet kaydedilemedi:", error);
    }
}

export function loadCart() {
    try {
        const raw = localStorage.getItem(CART_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error("Sepet yüklenemedi:", error);
        return [];
    }
}
