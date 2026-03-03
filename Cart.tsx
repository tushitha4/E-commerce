import { Link } from "react-router-dom";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <main className="container-shop py-20 text-center animate-bounce-in">
        <div className="p-6 rounded-full bg-secondary inline-block mb-6">
          <ShoppingBag className="h-12 w-12 text-muted-foreground/40" />
        </div>
        <h1 className="font-heading text-2xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-lg font-medium text-sm btn-shimmer hover-scale">
          Continue Shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </main>
    );
  }

  return (
    <main className="container-shop py-10">
      <h1 className="font-heading text-3xl font-bold mb-8 animate-slide-up">Shopping Cart</h1>
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1 space-y-4 stagger-children">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 p-4 bg-card rounded-xl border border-border hover:border-accent/20 transition-all duration-300 hover-lift">
              <Link to={`/product/${product.id}`} className="shrink-0">
                <img src={product.image} alt={product.name} className="w-24 h-24 object-cover rounded-lg" />
              </Link>
              <div className="flex-1">
                <div className="flex justify-between">
                  <Link to={`/product/${product.id}`} className="font-medium text-foreground hover:text-accent transition-colors story-link">{product.name}</Link>
                  <button onClick={() => removeFromCart(product.id)} className="text-muted-foreground hover:text-destructive transition-colors hover-scale"><X className="h-4 w-4" /></button>
                </div>
                <p className="text-sm text-muted-foreground capitalize">{product.category}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-0 border border-border rounded-lg overflow-hidden">
                    <button onClick={() => updateQuantity(product.id, quantity - 1)} className="px-3 py-1.5 hover:bg-secondary transition-colors"><Minus className="h-3 w-3" /></button>
                    <span className="text-sm font-medium w-10 text-center bg-secondary py-1.5">{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, quantity + 1)} className="px-3 py-1.5 hover:bg-secondary transition-colors"><Plus className="h-3 w-3" /></button>
                  </div>
                  <span className="font-bold text-lg">${product.price * quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:w-80 shrink-0 animate-slide-in-right">
          <div className="bg-card border border-border rounded-xl p-6 sticky top-24 hover-glow transition-all duration-500">
            <h3 className="font-heading text-lg font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2.5 text-sm mb-4">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="font-medium">${totalPrice}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span className="font-medium">{totalPrice > 100 ? <span className="text-accent">Free</span> : "$10"}</span></div>
            </div>
            <div className="border-t border-border pt-4 flex justify-between font-bold text-xl mb-6">
              <span>Total</span>
              <span className="text-gradient">${totalPrice > 100 ? totalPrice : totalPrice + 10}</span>
            </div>
            <Link to="/checkout" className="block text-center bg-accent text-accent-foreground px-8 py-3.5 rounded-lg font-medium text-sm btn-shimmer hover-scale">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;
