import { useEffect, useState } from 'react';
import bg1 from '../assets/bg-1.jpg';
import bg2 from '../assets/bg-2.jpg';
import bg3 from '../assets/bg-3.jpg';
import bg4 from '../assets/bg-4.jpg';

const SLIDES = [
  { src: bg1, alt: 'Fasilitas rumah sakit modern' },
  { src: bg2, alt: 'Lini produksi botol farmasi' },
  { src: bg3, alt: 'Konveyor produksi kapsul obat' },
  { src: bg4, alt: 'Rak penyimpanan sediaan farmasi' },
];

const SLIDE_INTERVAL_MS = 6000;

export default function BackgroundSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FAF7F7]"
    >
      {SLIDES.map((slide, index) => (
        <img
          key={slide.alt}
          src={slide.src}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
            index === activeIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Overlay putih semi-transparan agar teks, kartu, dan metrik tetap sangat terbaca */}
      <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-[#FBF5F5]/45" />
    </div>
  );
}
