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
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#5C1F26]"
    >
      {SLIDES.map((slide, index) => (
        <img
          key={slide.alt}
          src={slide.src}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
            index === activeIndex ? 'opacity-55' : 'opacity-0'
          }`}
        />
      ))}

      {/* Wash merah marun soft agar foto bg-1 sampai bg-4 tetap terlihat jelas (~50%) */}
      <div className="absolute inset-0 bg-[#6B212A]/45 backdrop-blur-[1px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#4E161D]/55 via-[#6B212A]/25 to-[#3D1116]/65" />
    </div>
  );
}
