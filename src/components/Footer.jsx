import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  const isMobile = window.innerWidth <= 768; // Eğer ekran genişliği 768px veya daha küçükse mobil

  const googleMapsLink = isMobile
    ? "https://maps.app.goo.gl/TkAmHFzTWQLwkYBu9" // Mobil uygulama linki
    : "https://maps.google.com/?q=Alaaddinbey+Mh.+623.Sk.+A/Apt.+No:2/1-15+Sam-1+Plaza,+Nilüfer,+Bursa,+Türkiye"; // Web linki

  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* Şirket İsmi */}
        <div>
          <h2 className="text-xl font-bold text-white mb-2">İNSO MÜHENDİSLİK</h2>
          <p className="text-gray-400 text-sm">
            Akıllı bina sistemleri ve danışmanlık hizmeti desteği.
          </p>
        </div>

        {/* İletişim Bilgileri */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">İletişim</h3>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaPhoneAlt /> +90 (224) 452 0061
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 mt-2">
            <FaEnvelope /> info@insomuhendislik.com
          </p>
        </div>

        {/* Konum Bilgisi ve Harita */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Konum</h3>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaMapMarkerAlt /> Alaaddinbey Mh. 623.Sk. A/Apt. No:2/1-15 Sam-1 Plaza, Nilüfer, Bursa
          </p>
          <a
            href={googleMapsLink}
            target={isMobile ? "_self" : "_blank"} // Mobilde aynı sayfada açılır, webde yeni pencerede
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-500 mt-2 inline-block"
          >
            Google Haritası'na Git
          </a>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} İNSO MÜHENDİSLİK. Tüm hakları saklıdır.
      </div>
    </footer>
  );
};

export default Footer;
