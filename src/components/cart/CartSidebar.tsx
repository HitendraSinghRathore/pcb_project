import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cart';
import { Link } from 'react-router-dom';

export function CartSidebar() {
  const { items, isOpen, toggleCart, removeItem, updateItem, getTotal } = useCartStore();

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
    } else {
      updateItem(id, { quantity, totalPrice: quantity * (items.find(item => item.id === id)?.unitPrice || 0) });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={toggleCart}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-background border-l shadow-lg z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold text-foreground">Shopping Cart ({items.length})</h2>
              <Button variant="ghost" size="sm" onClick={toggleCart}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-auto p-4 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
                  <p className="text-lg font-medium mb-2">Your cart is empty</p>
                  <p className="text-sm mb-6">Add some items to get started</p>
                  <Button asChild>
                    <Link 
                      to="/" 
                      onClick={() => {
                        toggleCart();
                        // Small delay to allow cart to close, then scroll to services
                        setTimeout(() => {
                          const servicesSection = document.getElementById('services');
                          if (servicesSection) {
                            servicesSection.scrollIntoView({ 
                              behavior: 'smooth',
                              block: 'start'
                            });
                          }
                        }, 100);
                      }}
                    >
                      Browse Services
                    </Link>
                  </Button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="bg-card rounded-lg border p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-medium text-foreground">{item.name}</h3>
                        <p className="text-sm text-muted-foreground capitalize">
                          {item.serviceType} Service
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Lead time: {item.leadTime}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="h-8 w-8 p-0"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-12 text-center text-foreground">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="h-8 w-8 p-0"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-foreground">₹{item.totalPrice.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">
                          ₹{item.unitPrice.toLocaleString()} each
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t p-4 space-y-4 bg-muted/30">
                <div className="flex justify-between items-center text-lg font-semibold text-foreground">
                  <span>Total:</span>
                  <span>₹{getTotal().toLocaleString()}</span>
                </div>
                <div className="space-y-2">
                  <Button asChild className="w-full" size="lg">
                    <Link to="/checkout" onClick={toggleCart}>
                      Proceed to Checkout
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/cart" onClick={toggleCart}>
                      View Cart
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
