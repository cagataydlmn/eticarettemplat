const KEY = "wishlist";

export const loadWishlist = () => {
    try {
        const raw = localStorage.getItem(KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

export const saveWishlist = (ids) => {
    try {
        localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
        // ignore
    }
};
