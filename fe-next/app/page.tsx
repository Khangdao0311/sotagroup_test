import { Metadata } from "next";

import FeedbackSlider from "@/components/FeedbackSlider";
import InteriorList from "@/components/InteriorList";
import NewsList from "@/components/NewsList";
import ProjectSlider from "@/components/ProjectSlider";
import Slider from "@/components/Slider";

export const metadata: Metadata = {
  title: "TRANG CHỦ - Nội Thất HD Home",
};

export default function Home() {
  return (
    <>
      <main>
        <section>
          <Slider />
        </section>
        <section>
          <div className="max-w-[1500px] mx-auto mt-[30px] grid grid-cols-1 sm:grid-cols-3">
            <div className="px-[15px] pb-[30px] h-full">
              <div className="p-2 border border-[#6d6666] rounded-[10px] h-full">
                <img
                  className="w-[60px] mx-auto mb-[18px]"
                  src="https://noithathdhome.com/wp-content/uploads/2020/05/return.png"
                  alt="icon"
                />
                <div>
                  <h5 className="uppercase leading-[1.2] font-bold text-center text-[#555] mb-[10px] text-lg">
                    Dịch vụ hàng đầu
                  </h5>
                  <p className="text-black text-center ">
                    Bảo hành lên tới 02 năm
                  </p>
                </div>
              </div>
            </div>
            <div className="px-[15px] pb-[30px] h-full">
              <div className="p-2 border border-[#6d6666] rounded-[10px] h-full">
                <img
                  className="w-[60px] mx-auto mb-[18px]"
                  src="https://noithathdhome.com/wp-content/uploads/2020/05/Delivery-Quickly.png"
                  alt="icon"
                />
                <div>
                  <h5 className="uppercase leading-[1.2] font-bold text-center text-[#555] mb-[10px] text-lg">
                    Giao hàng nhanh
                  </h5>
                  <p className="text-black text-center ">
                    Giao hàng trong 3-7 ngày làm việc
                  </p>
                </div>
              </div>
            </div>
            <div className="px-[15px] pb-[30px] h-full">
              <div className="p-2 border border-[#6d6666] rounded-[10px] h-full">
                <img
                  className="w-[60px] mx-auto mb-[18px]"
                  src="https://noithathdhome.com/wp-content/uploads/2020/05/24-7.png"
                  alt="icon"
                />
                <div>
                  <h5 className="uppercase leading-[1.2] font-bold text-center text-[#555] mb-[10px] text-lg">
                    Tư vấn 24/7
                  </h5>
                  <p className="text-black text-center ">
                    Tư vấn miễn phí tại nhà
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="pt-10"></div>
        <section>
          <div className="container-custom mb-6">
            <h3 className="mb-2.5 center-flex">
              <b className="flex-1 h-0.5 bg-[#555] opacity-10"></b>
              <span className="mx-[15px] text-center text-base sm:text-[20px] text-[#555] font-bold uppercase">
                DỰ ÁN THIẾT KẾ
              </span>
              <b className="flex-1 h-0.5 bg-[#555] opacity-10"></b>
            </h3>
          </div>
          <div className="max-w-[1500px] mx-auto">
            <ProjectSlider type="design" />
          </div>
        </section>
        <div className="pt-10"></div>
        <section>
          <div className="container-custom mb-6">
            <h3 className="mb-2.5 center-flex">
              <b className="flex-1 h-0.5 bg-[#555] opacity-10"></b>
              <span className="mx-[15px] text-center text-base sm:text-[20px] text-[#555] font-bold uppercase">
                DỰ ÁN THI CÔNG
              </span>
              <b className="flex-1 h-0.5 bg-[#555] opacity-10"></b>
            </h3>
          </div>
          <div className="max-w-[1500px] mx-auto">
            <ProjectSlider type="construction" />
          </div>
        </section>
        <div className="pt-10"></div>
        <section>
          <div className="container-custom mb-6">
            <h3 className="mb-2.5 center-flex">
              <b className="flex-1 h-0.5 bg-[#555] opacity-10"></b>
              <span className="mx-[15px] text-center text-base sm:text-[20px] text-[#555] font-bold uppercase">
                BỘ SƯU TẬP SOFA CHO NHÀ ĐẤT - BIỆT THỰ
              </span>
              <b className="flex-1 h-0.5 bg-[#555] opacity-10"></b>
            </h3>
          </div>
          <div className="max-w-[1500px] mx-auto">
            <InteriorList />
          </div>
        </section>
        <div className="pt-10"></div>
        <section>
          <div className="container-custom mb-6">
            <h3 className="mb-2.5 center-flex">
              <b className="flex-1 h-0.5 bg-[#555] opacity-10"></b>
              <span className="mx-[15px] text-center text-base sm:text-[20px] text-[#555] font-bold uppercase">
                KHÁCH HÀNG NÓI VỀ CHÚNG TÔI
              </span>
              <b className="flex-1 h-0.5 bg-[#555] opacity-10"></b>
            </h3>
          </div>
          <div className="max-w-[1500px] mx-auto">
            <FeedbackSlider />
          </div>
        </section>
        <div className="pt-10"></div>
        <section>
          <div className="container-custom mb-6">
            <h3 className="mb-2.5 center-flex">
              <b className="flex-1 h-0.5 bg-[#555] opacity-10"></b>
              <span className="mx-[15px] text-center text-[18px] sm:text-[20px] text-[#555] font-bold uppercase">
                Tin tức
              </span>
              <b className="flex-1 h-0.5 bg-[#555] opacity-10"></b>
            </h3>
          </div>
          <div className="max-w-[1500px] mx-auto flex flex-col sm:flex-row ">
            <div className="w-full sm:w-1/2 shrink-0 px-[15px] pb-[30px]">
              <iframe
                className="max-w-[560px] w-full h-full max-h-[315px]"
                title="YouTube video player"
                src="https://www.youtube.com/embed/UeBg34Lpgrw"
                frameBorder="0"
                allowFullScreen={true}
              ></iframe>
            </div>
            <div className="w-full sm:w-1/2 px-[15px] pb-[30px]">
              <NewsList />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
