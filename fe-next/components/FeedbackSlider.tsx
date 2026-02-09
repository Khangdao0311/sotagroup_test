/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import "swiper/css";
import "swiper/css/pagination";

import * as feedbackServices from "@/services/feedback";

function FeedbackSlider() {
  const [res, setRes] = useState<any>(null);
  useEffect(() => {
    feedbackServices
      .getQuery({ limit: 24 })
      .then((res) => setRes(res))
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <Swiper
      breakpoints={{
        0: {
          slidesPerView: 1,
          slidesPerGroup: 1,
        },
        640: {
          slidesPerView: 2,
          slidesPerGroup: 2,
        },
        768: {
          slidesPerView: 3,
          slidesPerGroup: 3,
        },
        1200: {
          slidesPerView: 4,
          slidesPerGroup: 4,
        },
      }}
      spaceBetween={0}
      loop={true}
      navigation={{
        prevEl: ".swiper-prev",
        nextEl: ".swiper-next",
      }}
      modules={[Navigation]}
      className="mySwiper group"
    >
      {res?.data.map((feedback: Feedback) => (
        <SwiperSlide key={feedback.id}>
          <div className="w-full px-[15px] group/item cursor-pointer">
            <div className="w-full h-[690px] overflow-hidden">
              <img
                className="hover:scale-110 transition-all duration-700 w-full h-full object-cover"
                src={feedback.image}
                alt=""
              />
            </div>
            <div className="p-2.5 pb-5">
              <h2 className="py-0.5 text-base text-[#555] font-bold text-center">
                {feedback.name}
              </h2>
              <div className="max-w-[30px] h-0.5 mx-auto my-2 bg-[#0000001a]" />
              <p
                className=" py-0.5 text-center text-[#777] group-hover/item:text-[#ee930b] line-clamp-2 after:content-['...'] after:ml-1"
                dangerouslySetInnerHTML={{ __html: feedback.description }}
              />
            </div>
          </div>
        </SwiperSlide>
      ))}
      <div>
        <div className="swiper-prev w-[30px] bg-white/50 h-full absolute top-0 -left-0.5 opacity-0 group-hover:opacity-100 group-hover:left-0 transition-all duration-300 z-10 center-flex hover:bg-white group/nav cursor-pointer">
          <FaAngleLeft className="w-[30px] h-[30px] p-[6px] text-black group-hover/nav:text-[#ee930b]" />
        </div>
        <div className="swiper-next w-[30px] bg-white/50 h-full absolute top-0 -right-0.5 opacity-0 group-hover:opacity-100 group-hover:right-0 transition-all duration-300 z-10 center-flex hover:bg-white group/nav cursor-pointer">
          <FaAngleRight className="w-[30px] h-[30px] p-[6px] text-black group-hover/nav:text-[#ee930b]" />
        </div>
      </div>
    </Swiper>
  );
}

export default FeedbackSlider;
