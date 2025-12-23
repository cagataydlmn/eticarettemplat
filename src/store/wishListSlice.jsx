import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    ids: [], // sadece product id'leri
};

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        toggleWishlist(state, action) {
            const id = action.payload;
            const index = state.ids.indexOf(id);

            if (index >= 0) {
                state.ids.splice(index, 1);
            } else {
                state.ids.push(id);
            }
        },
        clearWishlist(state) {
            state.ids = [];
        },
        setWishlist(state, action) {
            state.ids = Array.isArray(action.payload) ? action.payload : [];
        },
    },
});

export const { toggleWishlist, clearWishlist, setWishlist } =
    wishlistSlice.actions;

export default wishlistSlice.reducer;
