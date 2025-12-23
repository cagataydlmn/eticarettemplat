import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [], // { id, quantity }
    lastAdded: null, // Son eklenen ürün bilgisi için
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action) {
            const { id, quantity = 1 } = action.payload;
            const existingItem = state.items.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                state.items.push({ id, quantity });
            }
            
            // Son eklenen ürünü kaydet
            state.lastAdded = { id, quantity, timestamp: Date.now() };
        },
        removeFromCart(state, action) {
            const id = action.payload;
            state.items = state.items.filter(item => item.id !== id);
        },
        updateQuantity(state, action) {
            const { id, quantity } = action.payload;
            const item = state.items.find(item => item.id === id);
            
            if (item && quantity > 0) {
                item.quantity = quantity;
            } else if (item && quantity <= 0) {
                state.items = state.items.filter(item => item.id !== id);
            }
        },
        clearCart(state) {
            state.items = [];
        },
        setCart(state, action) {
            state.items = Array.isArray(action.payload) ? action.payload : [];
        },
        clearLastAdded(state) {
            state.lastAdded = null;
        },
    },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, setCart, clearLastAdded } =
    cartSlice.actions;

export default cartSlice.reducer;
