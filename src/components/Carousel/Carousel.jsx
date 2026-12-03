import { useState } from "react";
import "./carousel.css";

import bannerAvengers from "../../assets/banner_avengers.png";
import bannerMoana from "../../assets/banner_moana.png";
import bannerEnrolados from "../../assets/banner_enrolados.jpg";

const banners = [
  {
    id: 1,
    image: bannerAvengers,
    title: "Filmes para todos os momentos",
    description: "Descubra novas histórias para assistir.",
  },
  {
    id: 2,
    image: bannerMoana,
    title: "Grandes aventuras",
    description: "Explore mundos e histórias incríveis.",
  },
  {
    id: 3,
    image: bannerEnrolados,
    title: "Sua próxima história favorita",
    description: "Encontre seu próximo filme favorito.",
  },
];

export default function Carousel() {
  const [indiceAtual, setIndiceAtual] = useState(0);

  function anterior() {
    setIndiceAtual((indiceAtual - 1 + banners.length) % banners.length);
  }

  function proximo() {
    setIndiceAtual((indiceAtual + 1) % banners.length);
  }

  const banner = banners[indiceAtual];

  return (
    <section className="carousel" aria-label="Banners de filmes">
      <img
        className="carousel-image"
        src={banner.image}
        alt={banner.title}
      />

      <div className="carousel-overlay">
        <h2>{banner.title}</h2>
        <p>{banner.description}</p>
      </div>

      <button
        className="carousel-arrow carousel-prev"
        onClick={anterior}
        aria-label="Banner anterior"
        type="button"
      >
        &#8592;
      </button>

      <button
        className="carousel-arrow carousel-next"
        onClick={proximo}
        aria-label="Próximo banner"
        type="button"
      >
        &#8594;
      </button>

      <div className="carousel-dots">
        {banners.map((item, index) => (
          <button
            key={item.id}
            className={`carousel-dot ${
              index === indiceAtual ? "active" : ""
            }`}
            onClick={() => setIndiceAtual(index)}
            aria-label={`Ir para o banner ${index + 1}`}
            aria-current={index === indiceAtual ? "true" : undefined}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}
