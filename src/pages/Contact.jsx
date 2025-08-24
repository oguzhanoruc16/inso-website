import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [modal, setModal] = useState({ show: false, success: true, text: "" });

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, ""); // sadece rakam
    if (value.length > 10) value = value.slice(0, 10);

    // maskeleme: (xxx) xxx xx xx
    let formatted = "";
    if (value.length > 0) formatted = "(" + value.substring(0, 3);
    if (value.length >= 4) formatted += ") " + value.substring(3, 6);
    if (value.length >= 7) formatted += " " + value.substring(6, 8);
    if (value.length >= 9) formatted += " " + value.substring(8, 10);

    setFormData({ ...formData, phone: formatted });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setModal({ show: true, success: false, text: "Lütfen tüm alanları doldurun." });
      return;
    }

    if (!validateEmail(formData.email)) {
      setModal({ show: true, success: false, text: "Geçerli bir e-posta girin." });
      return;
    }

    if (formData.phone.replace(/\D/g, "").length !== 10) {
      setModal({ show: true, success: false, text: "Telefon numarası 10 rakam olmalıdır." });
      return;
    }

    try {
      const response = await fetch("https://formspree.io/f/mvgqkzwo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ name: "", email: "", phone: "", message: "" });
        setModal({ show: true, success: true, text: "Mesaj başarıyla gönderildi!" });
      } else {
        setModal({ show: true, success: false, text: "Mesaj gönderilemedi. Lütfen tekrar deneyin." });
      }
    } catch (error) {
      setModal({ show: true, success: false, text: "Mesaj gönderilemedi. Lütfen tekrar deneyin." });
      console.error(error);
    }

    setTimeout(() => setModal({ ...modal, show: false }), 3000);
  };

  return (
    <section id="contact" className="py-16 px-6 md:px-20 bg-gray-50 relative">
      <h2 className="text-3xl font-bold text-center mb-8">Bize Ulaşın</h2>
      

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md space-y-6"
      >
        <div>
          <label className="block font-medium mb-1">İsim Soyisim</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">E-posta</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Telefon</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handlePhoneChange}
            placeholder="(xxx) xxx xx xx"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Mesaj</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            rows={5}
            required
          />
        </div>

        <button
          type="submit"
          className="bg-primary text-white px-6 py-2 rounded hover:bg-primary-dark transition-colors"
        >
          Gönder
        </button>
      </form>

      {/* Modal */}
      {modal.show && (
        <div
          className={`fixed top-5 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded shadow-lg z-50 text-white transition-opacity duration-500 ${
            modal.success ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {modal.text}
        </div>
      )}

      {/* WhatsApp Butonu */}
      <div className="flex justify-center mt-10">
        <a
          href="https://wa.me/905495024536"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white px-8 py-6 rounded-lg hover:bg-green-600 transition-colors flex items-center gap-3"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M20.52 3.48A11.93 11.93 0 0012 0C5.37 0 .09 5.29.01 11.9a11.84 11.84 0 002.04 6.16l-2.15 7.85 8.07-2.11a11.95 11.95 0 006.03 1.54c6.63 0 11.95-5.37 11.95-12 0-3.2-1.24-6.2-3.48-8.96zm-8.5 17.52a9.88 9.88 0 01-5.24-1.52l-.37-.23-4.8 1.26 1.27-4.67-.24-.38A9.91 9.91 0 012 11.9c0-5.52 4.48-10 10-10 2.68 0 5.2 1.04 7.08 2.93a9.91 9.91 0 012.93 7.07c0 5.52-4.48 10-10 10zm5.48-7.87l-.78-.36c-.18-.08-.39-.03-.54.12l-.41.39a8.48 8.48 0 01-3.75-3.75l.39-.41c.15-.15.2-.36.12-.54l-.36-.78c-.09-.18-.27-.28-.47-.28H7.1c-.26 0-.47.21-.47.47 0 4.38 3.54 7.92 7.92 7.92.26 0 .47-.21.47-.47v-1.68c0-.2-.1-.38-.28-.47z" />
          </svg>
          <span className="text-lg font-medium">WhatsApp ile Yaz</span>
        </a>
      </div>
      
    </section>
  );
}    
export default Contact;
