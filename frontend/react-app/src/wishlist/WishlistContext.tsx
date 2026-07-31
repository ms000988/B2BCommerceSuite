// addToWishlist(product)
// removeFromWishlist(id)

import { createContext } from "react-router-dom";
import { Product } from "../types/Product";
interface WishlistContextValue {
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (id: number) => void;
  clearCart: () => void;
  decreaseQuantity: (id: number) => void;
}

// wishlistItems
export const WishlistContext = createContext<WishlistContextValue>({
    wishlist: [],
    addToWishlist: () => { },
    removeFromWishlist: () => { },
    clearCart: function (): void {
        throw new Error("Function not implemented.");
    },
    decreaseQuantity: function (id: number): void {
        throw new Error("Function not implemented.");
    }
});