import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email is required";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
  };

  const inputClass = (field: string) =>
    `w-full bg-background border rounded-md px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring ${errors[field] ? "border-destructive" : "border-border"}`;

  return (
    <main className="container-shop py-10">
      <h1 className="font-heading text-3xl font-bold mb-8">Contact Us</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <p className="text-muted-foreground leading-relaxed">
            Have a question? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
          <div className="space-y-6">
            {[
              { icon: Mail, title: "Email", value: "hello@luxe.com" },
              { icon: Phone, title: "Phone", value: "+1 (555) 123-4567" },
              { icon: MapPin, title: "Address", value: "123 Fashion Ave, New York, NY 10001" },
            ].map(({ icon: Icon, title, value }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="p-3 bg-secondary rounded-full">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">{title}</h3>
                  <p className="text-sm text-muted-foreground">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        {submitted ? (
          <div className="bg-card border border-border rounded-lg p-10 text-center animate-fade-in">
            <h2 className="font-heading text-2xl font-bold mb-4">Thank You!</h2>
            <p className="text-muted-foreground">Your message has been sent. We'll get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input value={form.name} onChange={(e) => handleChange("name", e.target.value)} className={inputClass("name")} />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} className={inputClass("email")} />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Subject</label>
              <input value={form.subject} onChange={(e) => handleChange("subject", e.target.value)} className={inputClass("subject")} />
              {errors.subject && <p className="text-xs text-destructive mt-1">{errors.subject}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea rows={5} value={form.message} onChange={(e) => handleChange("message", e.target.value)} className={inputClass("message")} />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
            </div>
            <button type="submit" className="bg-accent text-accent-foreground px-8 py-3 rounded-md font-medium text-sm hover:opacity-90 transition-opacity">
              Send Message
            </button>
          </form>
        )}
      </div>
    </main>
  );
};

export default Contact;
