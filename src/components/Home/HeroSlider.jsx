import React, { useState, useEffect } from "react";

export default function HeroSlider() {

  const slides = [
    {
      image: "/images/Slider_1.jpg",
      title: "Pure Water for Healthy Life",
      text: "Advanced RO Water Purifiers for Home & Industry",
    },
    {
      image: "/images/Slider_2.jpg",
      title: "Clean Water Solutions",
      text: "Reliable Water Treatment Systems for Every Need",
    },
    {
      image: "/images/Slider_2.jpg",
      title: "Trusted Water Experts",
      text: "Providing Safe Drinking Water with Modern Technology",
    }
  ];

  // duplicate first slide for smooth loop
  const extendedSlides = [...slides, slides[0]];

  const [current, setCurrent] = useState(0);
  const [transition, setTransition] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => prev + 1);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (current === slides.length) {
      setTimeout(() => {
        setTransition(false);
        setCurrent(0);
      }, 700);

      setTimeout(() => {
        setTransition(true);
      }, 800);
    }
  }, [current, slides.length]);

  return (
    <div className="relative w-full h-[300px] md:h-[450px] lg:h-[500px] overflow-hidden">

      {/* Slides */}
      <div
        className={`flex ${transition ? "transition-transform duration-700" : ""}`}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {extendedSlides.map((slide, index) => (
          <div key={index} className="min-w-full relative">

            <img
              src={slide.image}
              alt="slider"
              className="w-full h-[300px] md:h-[450px] lg:h-[500px] object-cover"
            />

            {/* Text */}
            <div className="absolute top-1/3 left-6 md:left-16 text-orange-500 max-w-md md:max-w-xl">

              <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3">
                {slide.title}
              </h2>

              <p className="text-sm md:text-lg">
                {slide.text}
              </p>

            </div>

          </div>
        ))}
      </div>

      {/* Dashes */}
      <div className="absolute bottom-12 w-full flex justify-center gap-3">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1 w-8 cursor-pointer ${
              current % slides.length === index
                ? "bg-blue-600"
                : "bg-gray-400"
            }`}
          />
        ))}
      </div>

    </div>
  );
}
