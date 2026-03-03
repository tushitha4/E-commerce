import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";

interface FormErrors {
  [key: string]: string;
}

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", address: "", city: "", zip: "", phone: "" });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = () => {
    const e: FormErrors = {};
    if (!form.firstName.trim()) e.firstName = "First name is required";
    if (!form.lastName.trim()) e.lastName = "Last name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.zip.trim()) e.zip = "ZIP code is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    clearCart();
    navigate("/order-confirmation");
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
  };

  const shipping = totalPrice > 100 ? 0 : 10;

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const inputClass = (field: string) =>
    `w-full bg-background border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring ${errors[field] ? "border-destructive" : "border-border"}`;

  return (
    <main className="container-shop py-10">
      <h1 className="font-heading text-3xl font-bold mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1 space-y-6">
          <h2 className="font-heading text-xl font-semibold">Shipping Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "First Name", field: "firstName" },
              { label: "Last Name", field: "lastName" },
              { label: "Email", field: "email", type: "email", full: false },
              { label: "Phone", field: "phone", type: "tel" },
              { label: "Address", field: "address", full: true },
              { label: "City", field: "city" },
              { label: "ZIP Code", field: "zip" },
            ].map(({ label, field, type, full }) => (
              <div key={field} className={full ? "sm:col-span-2" : ""}>
                <label className="block text-sm font-medium mb-1">{label}</label>
                <input
                  type={type || "text"}
                  value={(form as any)[field]}
                  onChange={(e) => handleChange(field, e.target.value)}
                  className={inputClass(field)}
                />
                {errors[field] && <p className="text-xs text-destructive mt-1">{errors[field]}</p>}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-80 shrink-0">
          <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
            <h3 className="font-heading text-lg font-semibold mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{product.name} × {quantity}</span>
                  <span>${product.price * quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 space-y-2 text-sm mb-4">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${totalPrice}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping}`}</span></div>
            </div>
            <div className="border-t border-border pt-4 flex justify-between font-semibold text-lg mb-6">
              <span>Total</span><span>${totalPrice + shipping}</span>
            </div>
            <button type="submit" className="w-full bg-accent text-accent-foreground py-3 rounded-md font-medium text-sm hover:opacity-90 transition-opacity">
              Place Order
            </button>
          </div>
        </div>
      </form>
    </main>
  );
};

export default Checkout;
