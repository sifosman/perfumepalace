import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      // Add item to cart
      addItem: (product, quantity = 1) => {
        const { items } = get();
        const existingItem = items.find(item => item.id === product.id);

        if (existingItem) {
          // Update quantity if item already exists
          set({
            items: items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          });
          toast.success(`Updated ${product.name} quantity in cart`);
        } else {
          // Add new item
          set({
            items: [...items, { ...product, quantity }]
          });
          toast.success(`${product.name} added to cart`);
        }
      },

      // Remove item from cart
      removeItem: (productId) => {
        const { items } = get();
        const item = items.find(item => item.id === productId);
        
        set({
          items: items.filter(item => item.id !== productId)
        });
        
        if (item) {
          toast.success(`${item.name} removed from cart`);
        }
      },

      // Update item quantity
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        const { items } = get();
        set({
          items: items.map(item =>
            item.id === productId
              ? { ...item, quantity }
              : item
          )
        });
      },

      // Clear cart
      clearCart: () => {
        set({ items: [] });
        toast.success('Cart cleared');
      },

      // Get cart totals
      getCartTotals: () => {
        const { items } = get();
        const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
        const tax = subtotal * 0.08; // 8% tax
        const shipping = subtotal > 50 ? 0 : 9.99; // Free shipping over $50
        const total = subtotal + tax + shipping;

        return {
          subtotal: Number(subtotal.toFixed(2)),
          tax: Number(tax.toFixed(2)),
          shipping: Number(shipping.toFixed(2)),
          total: Number(total.toFixed(2)),
          itemCount: items.reduce((count, item) => count + item.quantity, 0)
        };
      },

      // Get item count
      getItemCount: () => {
        const { items } = get();
        return items.reduce((count, item) => count + item.quantity, 0);
      },

      // Check if item is in cart
      isInCart: (productId) => {
        const { items } = get();
        return items.some(item => item.id === productId);
      },

      // Get item quantity in cart
      getItemQuantity: (productId) => {
        const { items } = get();
        const item = items.find(item => item.id === productId);
        return item ? item.quantity : 0;
      },

      // Set loading state
      setLoading: (loading) => {
        set({ isLoading: loading });
      }
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items })
    }
  )
);