import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag } from "lucide-react";
import useCartStore from "../../store/useCartStore";

export default function CartDrawer() {
  const { items, total, isOpen, closeCart, updateItem, removeItem, fetchCart } = useCartStore();

  useEffect(() => { if (isOpen) fetchCart(); }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="fixed right-0 top-0 bottom-0 w-96 bg-dark-2 border-l border-gold/20 z-50 flex flex-col p-8 overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-serif text-2xl text-ivory">Your Cart</h3>
              <button onClick={closeCart} className="text-ivory/70 hover:text-gold transition-colors">
                <X size={20} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-muted gap-4">
                <ShoppingBag size={40} className="opacity-20" />
                <p className="text-sm">Your cart is empty</p>
              </div>
            ) : (
              <>
                <div className="flex-1 flex flex-col gap-5">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 pb-5 border-b border-gold/10">
                      <div className="w-16 h-16 bg-dark-3 flex items-center justify-center text-2xl flex-shrink-0">
                        {item.product?.emoji || "🧴"}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-ivory mb-1">{item.product?.name}</p>
                        <p className="font-serif text-lg text-gold">
                          ₦{((item.product?.price || 0) * item.quantity).toLocaleString()}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateItem(item.id, item.quantity - 1)}
                            className="w-6 h-6 bg-dark-4 border border-gold/20 text-ivory text-sm hover:border-gold transition-colors">
                            −
                          </button>
                          <span className="text-sm">{item.quantity}</span>
                          <button onClick={() => updateItem(item.id, item.quantity + 1)}
                            className="w-6 h-6 bg-dark-4 border border-gold/20 text-ivory text-sm hover:border-gold transition-colors">
                            +
                          </button>
                          <button onClick={() => removeItem(item.id)}
                            className="ml-2 text-xs text-muted hover:text-ivory transition-colors">
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-gold/20">
                  <div className="flex justify-between font-serif text-2xl mb-4">
                    <span>Total</span>
                    <span className="text-gold">₦{total.toLocaleString()}</span>
                  </div>
                  <button
                    onClick={closeCart}
                    className="w-full bg-gradient-to-r from-gold to-gold-light text-dark py-3.5 text-xs tracking-widest uppercase font-medium shimmer-btn hover:-translate-y-0.5 transition-transform">
                    Checkout
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
