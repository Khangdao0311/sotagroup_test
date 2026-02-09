/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";

import * as newsServices from "@/services/news";
import * as projectServices from "@/services/project";

function ProjectsPage({
  projectType,
}: {
  projectType: "design" | "construction";
}) {
  const [resNews, setResNews] = useState<any>(null);
  const [resProject, setResProject] = useState<any>(null);
  const [active, setActive] = useState<string>("villa");
  const [hover, setHover] = useState<string | null>(null);

  const getIsActive = (id: string) =>
    hover !== null ? hover === id : active === id;

  useEffect(() => {
    newsServices
      .getQuery({ limit: 3 })
      .then((res) => setResNews(res))
      .catch((err) => {
        console.log(err);
      });
  }, []);
  useEffect(() => {
    projectServices
      .getQuery({ projectType: projectType, buildingType: active, limit: 12 })
      .then((res) => setResProject(res))
      .catch((err) => {
        console.log(err);
      });
  }, [active]);
  return (
    <>
      <section>
        <div className="group w-full h-[150px] bg-cover bg-no-repeat bg-[url('https://noithathdhome.com/wp-content/uploads/2021/07/donggia01-1400x744.jpg')] bg-[11%_46%]">
          <div className="w-full h-full bg-[#fdfbfb8d] center-flex">
            <h1 className="text-[#ec6b08] group-hover:text-[#0693e3] font-bold text-[38px] sm:text-[40px] lg:text-[56px]">
              Dự Án {projectType === "design" ? "Thiết Kế" : "Thi Công"}
            </h1>
          </div>
        </div>
      </section>
      <section>
        <div className="max-w-[1500px] mx-auto mt-[30px]">
          <div className="px-[15px] pb-[30px]">
            <div className="px-2.5 mt-4 bg-[#eff2f456] border border-[#d8d2d2]">
              <div className="center-flex">
                <div
                  className={`
                    px-4.5 py-2.5 
                    border-b-4 
                    ${getIsActive("villa") ? "border-[#ec6b08] text-[#111111]" : "border-transparent text-[#666666d9]"}
                    cursor-pointer 
                    text-base md:text-lg font-bold 
                    transition-all duration-300
                  `}
                  onClick={() => setActive("villa")}
                  onMouseEnter={() => setHover("villa")}
                  onMouseLeave={() => setHover(null)}
                >
                  Biệt Thự
                </div>
                <div
                  className={`
                    px-4.5 py-2.5 
                    border-b-4 
                    ${getIsActive("apartment") ? "border-[#ec6b08] text-[#111111]" : "border-transparent text-[#666666d9]"}
                    cursor-pointer 
                    text-base md:text-lg font-bold 
                    transition-all duration-300
                  `}
                  onClick={() => setActive("apartment")}
                  onMouseEnter={() => setHover("apartment")}
                  onMouseLeave={() => setHover(null)}
                >
                  Chung Cư
                </div>
                <div
                  className={`
                    px-4.5 py-2.5 
                    border-b-4 
                    ${getIsActive("townhouse") ? "border-[#ec6b08] text-[#111111]" : "border-transparent text-[#666666d9]"}
                    cursor-pointer 
                    text-base md:text-lg font-bold 
                    transition-all duration-300
                  `}
                  onClick={() => setActive("townhouse")}
                  onMouseEnter={() => setHover("townhouse")}
                  onMouseLeave={() => setHover(null)}
                >
                  Nhà Phố
                </div>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {resProject?.data.map((project: Project) => (
                  <div
                    key={project.id}
                    className="px-[15px] pb-[30px] group relative cursor-pointer"
                  >
                    <div className="w-full aspect-square overflow-hidden group-hover:opacity-70">
                      <img
                        className="w-full h-full group-hover:scale-110 transition-all duration-[5s] "
                        src={project.image}
                        alt={project.name}
                      />
                    </div>
                    <div className="-mt-[15%] mx-auto max-w-[85%] min-h-[82px] px-5 py-[15px] bg-[#fffffff2] relative z-10 ">
                      <h5 className="text-sm md:text-base font-bold text-[#555] text-center leading-[1.3]">
                        {project.name}
                      </h5>
                      <div className="w-[30px] h-0.5 mx-auto my-2 bg-[#0000001a]"></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="center-flex">
                <div className="rounded-[10px] text-white bg-[#ec6b08] cursor-pointer text-base font-medium px-4.5 mb-[15px] leading-[38px] min-h-[38px] transition-all hover:bg-[#bd5606]">
                  Xem thêm
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <h3 className="px-[15px] pb-[30px]">
          <p className="w-full mx-[15px] text-center text-[22px] md:text-[28px] mb-3.5 text-[#555] font-bold">
            Tin Tức
          </p>
        </h3>
        <div className="max-w-[1500px] mx-auto flex flex-col sm:flex-row ">
          <div className="w-full sm:w-1/2 px-[15px] pb-[30px]">
            <iframe
              title="YouTube video player"
              src="https://www.youtube.com/embed/UeBg34Lpgrw"
              className="max-w-[560px] w-full h-full max-h-[315px]"
              frameBorder="0"
              allowFullScreen={true}
            ></iframe>
          </div>
          <div className="w-full sm:w-1/2 px-[15px] pb-[30px] -mt-[11px]">
            {resNews?.data.map((newsItem: News) => (
              <div
                key={newsItem.id}
                className=" group cursor-pointer px-[15px] pb-[30px] "
              >
                <div className="flex flex-col sm:flex-row group-hover:shadow-[1px_5px_5px_rgba(0,0,0,.20)] transition-all duration-300">
                  <div className="w-full sm:w-[32%] shrink-0 h-[129px] overflow-hidden">
                    <img
                      src={newsItem.image}
                      alt={newsItem.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 px-1.5 sm:px-5 pt-2 pb-4 h-[129px] overflow-hidden flex flex-col">
                    <h2 className="text-base font-bold text-[#555] line-clamp-2 group-hover:text-[#ee930b] transition-colors">
                      {newsItem.title}
                    </h2>
                    <div className="max-w-[30px] h-0.5 my-1.5 bg-[#0000001a]" />
                    <p
                      className="text-xs text-[#777] line-clamp-1 group-hover:text-[#ee930b] transition-colors"
                      dangerouslySetInnerHTML={{ __html: newsItem.description }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProjectsPage;
