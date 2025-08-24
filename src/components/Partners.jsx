import React from "react";
import siemens from "../assets/siemens.png";
import panasonic from "../assets/panasonic.png";
import hager from "../assets/hager.png";
import abb from "../assets/abb.png";
import legrand from "../assets/legrand.png";
import schneider from "../assets/schneider.png";

const partners = [
  { name: "Siemens", logo: siemens, url: "https://www.siemens.com" },
  { name: "Panasonic", logo: panasonic, url: "https://www.panasonic.com" },
  { name: "Hager", logo: hager, url: "https://www.hager.com" },
  { name: "ABB", logo: abb, url: "https://new.abb.com" },
  { name: "Legrand", logo: legrand, url: "https://www.legrand.com" },
  { name: "Schneider", logo: schneider, url: "https://www.se.com" },
];

const Partners = () => {
  return (
    <section className="bg-white py-12 px-6" id="partners">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        İş Ortaklarımız
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center justify-items-center">
        {partners.map((partner) => (
          <a
            key={partner.name}
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center group"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-48 object-contain grayscale hover:grayscale-0 transition duration-300 ease-in-out"
              style={{ maxWidth: "200px" }}
            />
            {/* Tooltip */}
            <span className="absolute bottom-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs px-2 py-1 rounded pointer-events-none">
              {partner.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Partners;
