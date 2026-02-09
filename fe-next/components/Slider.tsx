/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRef, useState } from "react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";

function Slider() {
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Swiper
      onSwiper={(swiper) => (swiperRef.current = swiper)}
      spaceBetween={30}
      effect="fade"
      loop
      autoplay={{
        delay: 2000,
        disableOnInteraction: true,
      }}
      navigation={{
        prevEl: ".swiper-prev",
        nextEl: ".swiper-next",
      }}
      onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      modules={[EffectFade, Navigation, Autoplay]}
      className="mySwiper w-full aspect-[64/23] bg-amber-200 relative group"
    >
      <SwiperSlide>
        <img
          className="w-full h-full object-cover"
          src="https://noithathdhome.com/wp-content/uploads/2022/05/bn20222.jpg"
          alt=""
        />
      </SwiperSlide>

      <SwiperSlide>
        <img
          className="w-full h-full object-cover"
          src="https://noithathdhome.com/wp-content/uploads/2022/05/bn20221.jpg"
          alt=""
        />
      </SwiperSlide>

      <SwiperSlide>
        <img
          className="w-full h-full object-cover"
          src="https://noithathdhome.com/wp-content/uploads/2022/02/banner2022_2.jpg"
          alt=""
        />
      </SwiperSlide>

      <SwiperSlide>
        <img
          className="w-full h-full object-cover"
          src="https://noithathdhome.com/wp-content/uploads/2022/05/bn20225.jpg"
          alt=""
        />
      </SwiperSlide>

      <SwiperSlide>
        <img
          className="w-full h-full object-cover"
          src="https://noithathdhome.com/wp-content/uploads/2022/05/bn20223.jpg"
          alt=""
        />
      </SwiperSlide>
      {/* Custom Navigation */}
      <FaAngleLeft className="swiper-prev w-9 h-9 rounded-full p-2 fill-white border-2 border-white absolute top-1/2 left-[2%] z-10 cursor-pointer hover:bg-[#ec6b08] hover:border-[#ec6b08] transition-all duration-300 opacity-0 group-hover:opacity-100 translate-x-[20%] group-hover:translate-x-0" />
      <FaAngleRight className="swiper-next w-9 h-9 rounded-full p-2 fill-white border-2 border-white absolute top-1/2 right-[2%] z-10 cursor-pointer hover:bg-[#ec6b08] hover:border-[#ec6b08] transition-all duration-300 opacity-0 group-hover:opacity-100 -translate-x-[20%] group-hover:-translate-x-0" />
      {/* Custom Pagination */}
      <div className="w-full flex justify-center gap-2.5 absolute left-1/2 -translate-x-1/2 bottom-[15px] z-10">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            onClick={() => swiperRef.current?.slideToLoop(i)}
            className={`w-10 h-1 cursor-pointer transition-all duration-300 bg-white
              ${activeIndex === i ? "opacity-100" : "opacity-60 hover:opacity-100"}
            `}
          />
        ))}
      </div>
    </Swiper>
  );
}

export default Slider;
