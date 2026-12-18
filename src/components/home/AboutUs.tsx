"use client";
import Link from "next/link";
import Image from "next/image";
import { Playfair_Display, Montserrat } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500", "600"] });

export default function AboutUs() {
  return (
    <section className="w-full flex flex-col mt-8 md:mt-16">
      
      {/* Title above banner */}
      <div className="flex justify-center items-center mb-8 md:mb-12">
        <div className="flex items-center gap-3 md:gap-4">
          <span className="text-[#230532] text-[23px] leading-none">✦</span>
          <h2 className={`${playfair.className} text-[#230532] text-3xl md:text-[42px] font-bold tracking-wide`}>
            About Us
          </h2>
          <span className="text-[#230532] text-[23px] leading-none">✦</span>
        </div>
      </div>

      {/* Top Banner Section */}
      <div className="relative w-full bg-[#1d0b28] overflow-hidden flex flex-col lg:min-h-[620px] lg:justify-center">
        
        {/* Background Image */}
        <div className="relative h-[260px] sm:h-[360px] lg:absolute lg:inset-0 lg:h-auto">
          <Image
            src="/images/bakya-about-silver.png"
            alt="Illustrative silver anklet, ring and chain arranged on deep purple velvet"
            fill
            className="object-cover object-[85%_55%] lg:object-right"
            sizes="100vw"
          />
        </div>
        
        {/* Deep purple gradient overlay for readability */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block bg-gradient-to-r from-[#230532] via-[#230532]/85 to-[#230532]/5" />

        {/* Content Container */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-10 sm:px-10 lg:px-16 lg:py-14 w-full">
          <div className="max-w-[600px] lg:max-w-[560px] text-white">
            <h2 className={`${playfair.className} text-[32px] sm:text-4xl lg:text-[44px] font-bold mb-6 md:mb-8 leading-[1.2] tracking-wide`}>
              Crafting Timeless Elegance in Every Detail
            </h2>
            
            <p className={`${montserrat.className} text-[15px] sm:text-[16px] font-light leading-[1.8] mb-8 md:mb-10 text-white/90`}>
              At Bakya, we believe jewellery is more than an accessory — it is a reflection of heritage, craftsmanship, and personal expression. Each piece is thoughtfully designed and crafted with precision, blending traditional artistry with modern elegance. From everyday essentials to bridal masterpieces, our collections are created to celebrate every moment with authenticity and timeless beauty.
            </p>

            <ul className={`${montserrat.className} space-y-4 mb-10 text-[14px] sm:text-[15px] font-normal text-white/90`}>
              <li className="flex items-center gap-4">
                <div className="flex-shrink-0 text-[#F1D380]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </div>
                <span>Handcrafted with precision</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="flex-shrink-0 text-[#F1D380]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </div>
                <span>Product details shown clearly</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="flex-shrink-0 text-[#F1D380]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </div>
                <span>Designed for modern elegance</span>
              </li>
            </ul>

            <Link 
              href="/about" 
              className={`${montserrat.className} inline-flex items-center justify-center bg-[#F1D380] text-[#230532] px-8 py-3.5 rounded text-[14px] sm:text-[15px] font-bold tracking-[0.05em] uppercase hover:bg-[#e0c06b] hover:scale-[1.02] transition-all shadow-lg`}
            >
              Explore Our Story
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
}
