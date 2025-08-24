import aboutImage from "../assets/inso.png"; 
import React from "react";

const About = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-10 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Görsel Alanı */}
        <div className="w-full">
          <img
            src={aboutImage}
            alt="İNSO Mühendislik"
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>

        {/* Metin Alanı */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Hakkımızda</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            İNSO MÜHENDİSLİK A.Ş. olarak KNX tabanlı akıllı bina otomasyon sistemleri ve danışmanlık hizmetleri alanlarında faaliyet göstermekteyiz.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            Projelendirme aşamasından saha uygulamasına kadar tüm süreçlerde kaliteli ve sürdürülebilir çözümler sunuyoruz. Enerji verimliliği, güvenlik, konfor ve uzaktan erişim gibi kriterleri bir araya getirerek müşterilerimize maksimum fayda sağlıyoruz.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Bursa merkezli firmamız, Türkiye genelinde birçok başarılı projeye imza atmıştır. Sunduğumuz hizmetlerde yenilikçi teknolojileri takip ediyor, her projeye özel çözümler geliştiriyoruz.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
