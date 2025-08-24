const Hero = () => {
    return (
      <section className="bg-gradient-to-r from-blue-100 to-white py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            Akıllı Çözümlerle Geleceği İnşa Ediyoruz
          </h1>
          <p className="text-gray-600 text-lg md:text-xl mb-8">
            İNSO Mühendislik olarak KNX akıllı bina sistemleri ve danışmanlık hizmeti çözümlerinde uzmanız.
          </p>
          <a
            href="#services"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-blue-700 transition"
          >
            Hizmetlerimizi İncele
          </a>
        </div>
      </section>
    );
  };
  
  export default Hero;
  