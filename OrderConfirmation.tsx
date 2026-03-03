import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

const OrderConfirmation = () => {
  return (
    <main className="container-shop py-20 text-center animate-fade-in">
      <CheckCircle className="h-20 w-20 text-accent mx-auto mb-6" />
      <h1 className="font-heading text-3xl font-bold mb-4">Order Confirmed!</h1>
      <p className="text-muted-foreground max-w-md mx-auto mb-8">
        Thank you for your purchase. Your order has been placed successfully and you will receive a confirmation email shortly.
      </p>
      <div className="bg-card border border-border rounded-lg p-6 max-w-sm mx-auto mb-8">
        <p className="text-sm text-muted-foreground">Order Number</p>
        <p className="text-xl font-bold mt-1">#LX{Math.floor(Math.random() * 90000) + 10000}</p>
      </div>
      <Link to="/products" className="inline-block bg-accent text-accent-foreground px-8 py-3 rounded-md font-medium text-sm hover:opacity-90 transition-opacity">
        Continue Shopping
      </Link>
    </main>
  );
};

export default OrderConfirmation;
