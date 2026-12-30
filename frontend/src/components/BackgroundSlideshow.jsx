import bg1 from '../assets/bg-1.jpg';
import bg2 from '../assets/bg-2.jpg';
import bg3 from '../assets/bg-3.jpg';
import bg4 from '../assets/bg-4.jpg';

export const BACKGROUND_SLIDES = [
  { src: bg1, alt: 'Fasilitas rumah sakit modern' },
  { src: bg2, alt: 'Lini produksi botol farmasi' },
  { src: bg3, alt: 'Konveyor produksi kapsul obat' },
  { src: bg4, alt: 'Rak penyimpanan sediaan farmasi' },
];

export default function BackgroundSlideshow({ activeIndex }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#5C1F26]"
    >
      {BACKGROUND_SLIDES.map((slide, index) => (
        <img
          key={slide.alt}
          src={slide.src}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
            index === activeIndex ? 'opacity-75' : 'opacity-0'
          }`}
        />
      ))}

      {/* Wash merah marun soft agar foto tetap menonjol */}
      <div className="absolute inset-0 bg-[#6B212A]/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#3B0F1A]/60 via-[#6B212A]/16 to-[#3D1116]/48" />
      {/* Penguat kontras halus dari kiri ke kanan di area atas (Hero) */}
      <div className="absolute inset-x-0 top-0 h-[360px] bg-gradient-to-r from-[#3B0F1A]/60 via-[#3B0F1A]/30 to-transparent" />
    </div>
  );
}
