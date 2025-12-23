import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from "./wishListSlice";
import cartReducer from "./cartSlice";
import { loadWishlist, saveWishlist } from "./persistWishlist";
import { loadCart, saveCart } from "./persistCart";

const preloadedState = {
    wishlist: {
        ids: loadWishlist(),
    },
    cart: {
        items: loadCart(),
    },
};

export const store = configureStore({
    reducer: {
        wishlist: wishlistReducer,
        cart: cartReducer,
    },
    preloadedState,
});

store.subscribe(() => {
    saveWishlist(store.getState().wishlist.ids);
    saveCart(store.getState().cart.items);
});
