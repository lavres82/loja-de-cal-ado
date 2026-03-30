import { Link } from 'react-router';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useRef, useState } from 'react';
import sneaker1 from '../../assets/46422b040b59e87a698555f52632ec86d758c46a.png';
import sneaker2 from '../../assets/89f963f9653d990e19638d8ab6a1303d5ed71b5b.png';
import sneaker3 from '../../assets/4ac1b320f7f46ea0e6b65b5752314fb0441dac84.png';
import sneaker4 from '../../assets/b37ac3669e0e41d0e61091896bc0eb01b8a38f7d.png';

export function Hero() {
  const sliderRef = useRef<Slider>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const images = [sneaker1, sneaker2, sneaker3, sneaker4];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    pauseOnHover: true,
    beforeChange: (_current: number, next: number) => setCurrentSlide(next)
  };

  return (
    <section className="bg-[#F5F5F5] relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 lg:space-y-8 z-10">
            <span className="inline-block text-[#F6AA1C] font-bold text-sm lg:text-base">
              Melhores ofertas personalizadas
            </span>
            <h1 className="text-4xl lg:text-6xl font-extrabold text-[#1F1F1F] leading-tight">
              Queima de stoque Nike 🔥
            </h1>
            <p className="text-[#474747] text-base lg:text-lg max-w-md">
              Consequat culpa exercitation mollit nisi excepteur do do tempor laboris eiusmod irure consectetur.
            </p>
            <Link to="/produtos" className="inline-block bg-[#C92071] text-white px-12 py-3.5 rounded-lg font-bold text-sm hover:bg-[#a01759] transition-colors">
              Ver Ofertas
            </Link>
          </div>

          {/* Product Image Carousel */}
          <div className="relative flex items-center justify-center">
            {/* Decorative Dots */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-30 z-0">
              <div className="grid grid-cols-8 gap-2">
                {[...Array(64)].map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#F6AA1C]"></div>
                ))}
              </div>
            </div>
            
            {/* Sneaker Carousel */}
            <div className="relative z-10 w-full max-w-2xl">
              <Slider ref={sliderRef} {...settings}>
                {images.map((image, index) => (
                  <div key={index} className="focus:outline-none">
                    <img
                      src={image}
                      alt={`Nike Sneaker ${index + 1}`}
                      className="w-full drop-shadow-2xl"
                    />
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center gap-2 mt-12">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => sliderRef.current?.slickGoTo(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentSlide === index ? 'bg-[#C92071]' : 'bg-gray-300'
              }`}
              aria-label={`Ir para slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}