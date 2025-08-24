import { useEffect } from "react";

const services = [
  {
    title: "Akıllı Bina Sistemleri",
    description: "KNX protokolüyle ev ve iş yerlerinde enerji verimliliği ve konfor sunuyoruz.",
  },
  {
    title: "Proje Danışmanlığı",
    description: "İnşaat öncesi ve sonrası süreçlerde mühendislik danışmanlığı sağlıyoruz.",
  },
  {
    title: "Enerji Yönetimi",
    description: "Enerji tüketimini izleyip kontrol altına alabileceğiniz çözümler sunarız.",
  },
];

export default function Services() {
  useEffect(() => {
    const reveal = () => {
      const elements = document.querySelectorAll(".reveal");
      elements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (top < windowHeight - 100) {
          el.classList.add("animate-fade");
        }
      });
    };

    window.addEventListener("scroll", reveal);
    return () => window.removeEventListener("scroll", reveal);
  }, []);

  return (
    <section id="services" className="py-20 px-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Hizmetlerimiz</h2>
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="reveal opacity-0 bg-white rounded-lg shadow-md p-6 border-t-4 border-primary transition-transform"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
