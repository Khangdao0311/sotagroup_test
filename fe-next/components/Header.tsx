"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Drawer, Popover } from "antd";
import {
  FaAngleDown,
  FaChevronDown,
  FaFacebookF,
  FaPhone,
  FaXmark,
  FaYoutube,
} from "react-icons/fa6";
import { LuSearch } from "react-icons/lu";
import { PiListThin } from "react-icons/pi";

import { useScrollY } from "@/app/hooks/useScrollY";
import config from "@/config";

function Header() {
  const [openNav, setOpenNav] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  const router = useRouter();
  return (
    <header
      className={`sticky z-30 transition-all duration-1000 ease-out ${useScrollY() > 150 ? "top-0 -translate-y-[38.4px] sm:-translate-y-[19.2px] md:-translate-y-[29.2px]" : "-top-[150px] translate-y-0"}`}
    >
      {/* header-top */}
      <div className="bg-[#424242]">
        <div className="container-custom flex items-center justify-center md:justify-between">
          <strong className="leading-[1.6] uppercase font-medium tracking-wider text-[12px] text-white">
            Giảm Tới 3% cho tất cả các hợp đồng thi công nguyên căn
          </strong>
          <div className="hidden md:flex  items-center">
            <a
              href="https://noithathdhome.com/tin-tuc/"
              className="mr-3 py-[5px] font-normal text-white/80 text-[0.8em] transition-all duration-200 hover:text-white relative after:absolute after:-right-[0.7em] after:top-1/2 after:-translate-y-1/2 after:h-[14px] after:w-[.5px] after:bg-white/40"
            >
              Tin Tức
            </a>
            <a
              href="https://noithathdhome.com/huong-dan-dat-mua-thanh-toan-van-chuyen/"
              className="mx-3 py-[5px] font-normal text-white/80 text-[0.8em] transition-all duration-200 hover:text-white"
            >
              Mua hàng ưu đãi
            </a>
            <div className="flex gap-[6px]">
              <FaFacebookF className="w-3 h-3 text-white" />
              <FaYoutube className="w-3 h-3 text-white" />
            </div>
          </div>
        </div>
      </div>
      {/* heaeder */}
      <div className="bg-white">
        <div className="container-custom flex">
          <>
            {/* list nav */}
            <div className="flex-1 shrink flex md:hidden items-center justify-start">
              <PiListThin
                className="w-6 h-7"
                onClick={() => setOpenNav(true)}
              />
            </div>
            {/* Drawer Nav */}
            <Drawer
              title={false}
              placement={"left"}
              closable={false}
              onClose={() => setOpenNav(false)}
              open={openNav}
              size="65%"
              styles={{
                body: {
                  padding: "30px 0",
                },
                mask: {
                  backdropFilter: "none",
                  WebkitBackdropFilter: "none",
                  background: "rgba(0,0,0,0.45)",
                },
              }}
              className="relative"
            >
              <div className="w-full h-full divide-y divide-[#ececec]">
                <div className="w-full p-5">
                  <div className="w-full h-[33px] relative ">
                    <input
                      type="text"
                      placeholder="Tìm kiếm..."
                      className="w-full h-full  px-[10px] border border-black/9 outline-none rounded-full text-[#777] bg-black/3 text-sm"
                    />
                    <div className="h-full px-3 absolute top-0 right-0 center-flex">
                      <LuSearch className="w-4 h-[18px]" />
                    </div>
                  </div>
                </div>
                <div>
                  <div
                    onClick={() => {  
                      router.push(config.routes.home);
                      setOpenNav(false);
                    }}
                    className="flex items-center"
                  >
                    <div className="flex-1 py-[15px] pl-5 uppercase text-[#666666D9] font-bold text-sm ">
                      Trang chủ
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center">
                    <div className="flex-1 py-[15px] pl-5 uppercase text-[#666666D9] font-bold text-sm ">
                      Giới thiệu
                    </div>
                  </div>
                </div>
                <div>
                  <div
                    className="flex items-center"
                    onClick={(e) => {
                      e.currentTarget.firstElementChild?.classList.toggle(
                        "!text-[#111111d9]",
                      );

                      e.currentTarget.lastElementChild?.children[0].classList.toggle(
                        "rotate-180",
                      );
                      e.currentTarget.nextElementSibling?.classList.toggle(
                        "pb-[30px]",
                      );
                      e.currentTarget.nextElementSibling?.classList.toggle(
                        "!h-auto",
                      );
                      e.currentTarget.parentElement?.classList.toggle(
                        "bg-[#0000000d]",
                      );
                      Array.from(
                        e.currentTarget.nextElementSibling?.children || [],
                      ).map((el) => {
                        el.firstElementChild?.classList.toggle("!pl-5");
                        el.firstElementChild?.classList.toggle("!opacity-100");
                      });
                    }}
                  >
                    <div className="flex-1 py-[15px] pl-5 uppercase text-[#666666D9] font-bold text-sm ">
                      Dự án
                    </div>
                    <div className="w-[50px] center-flex">
                      <FaAngleDown className="w-4.5 h-4.5 transition-all " />
                    </div>
                  </div>
                  <div className=" h-0 overflow-hidden">
                    <div
                      onClick={() => {
                        router.push(config.routes.designProject);
                        setOpenNav(false);
                      }}
                      className="pl-2 cursor-pointer"
                    >
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Dự Án Thiết Kế
                      </div>
                    </div>
                    <div
                      onClick={() => {
                        router.push(config.routes.constructionProject);
                        setOpenNav(false);
                      }}
                      className="pl-2 cursor-pointer"
                    >
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Dự Án thi công
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div
                    className="flex items-center"
                    onClick={(e) => {
                      e.currentTarget.firstElementChild?.classList.toggle(
                        "!text-[#111111d9]",
                      );

                      e.currentTarget.lastElementChild?.children[0].classList.toggle(
                        "rotate-180",
                      );
                      e.currentTarget.nextElementSibling?.classList.toggle(
                        "pb-[30px]",
                      );
                      e.currentTarget.nextElementSibling?.classList.toggle(
                        "!h-auto",
                      );
                      e.currentTarget.parentElement?.classList.toggle(
                        "bg-[#0000000d]",
                      );
                      Array.from(
                        e.currentTarget.nextElementSibling?.children || [],
                      ).map((el) => {
                        el.firstElementChild?.classList.toggle("!pl-5");
                        el.firstElementChild?.classList.toggle("!opacity-100");
                      });
                    }}
                  >
                    <div className="flex-1 py-[15px] pl-5 uppercase text-[#666666D9] font-bold text-sm ">
                      Nội thất gỗ óc chó
                    </div>
                    <div className="w-[50px] center-flex">
                      <FaAngleDown className="w-4.5 h-4.5 transition-all " />
                    </div>
                  </div>
                  <div className=" h-0 overflow-hidden">
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Sofa Gỗ Óc Chó
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Kệ Tivi Gỗ Óc Chó
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Kệ Trang Trí Gỗ Óc Chó
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Bàn Ăn Gỗ Óc Chó
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Bàn Trà Gỗ Óc Chó
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Giường Ngủ Gỗ Óc Chó
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div
                    className="flex items-center"
                    onClick={(e) => {
                      e.currentTarget.firstElementChild?.classList.toggle(
                        "!text-[#111111d9]",
                      );

                      e.currentTarget.lastElementChild?.children[0].classList.toggle(
                        "rotate-180",
                      );
                      e.currentTarget.nextElementSibling?.classList.toggle(
                        "pb-[30px]",
                      );
                      e.currentTarget.nextElementSibling?.classList.toggle(
                        "!h-auto",
                      );
                      e.currentTarget.parentElement?.classList.toggle(
                        "bg-[#0000000d]",
                      );
                      Array.from(
                        e.currentTarget.nextElementSibling?.children || [],
                      ).map((el) => {
                        el.firstElementChild?.classList.toggle("!pl-5");
                        el.firstElementChild?.classList.toggle("!opacity-100");
                      });
                    }}
                  >
                    <div className="flex-1 py-[15px] pl-5 uppercase text-[#666666D9] font-bold text-sm ">
                      Phòng khách
                    </div>
                    <div className="w-[50px] center-flex">
                      <FaAngleDown className="w-4.5 h-4.5 transition-all " />
                    </div>
                  </div>
                  <div className=" h-0 overflow-hidden">
                    <div className="pl-2 mb-4">
                      <div className="pl-2 cursor-pointer">
                        <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                          Sofa Gỗ
                        </div>
                      </div>
                      <div className="pl-2 cursor-pointer">
                        <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                          Sofa Gỗ Óc Chó
                        </div>
                      </div>
                      <div className="pl-2 cursor-pointer">
                        <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                          Sofa Gỗ Sồi
                        </div>
                      </div>
                      <div className="pl-2 cursor-pointer">
                        <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                          Sofa Gỗ Hương
                        </div>
                      </div>
                      <div className="pl-2 cursor-pointer">
                        <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                          Sofa Gỗ Gõ Đỏ
                        </div>
                      </div>
                      <div className="pl-2 cursor-pointer">
                        <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                          Sofa Gỗ Mun
                        </div>
                      </div>
                      <div className="pl-2 cursor-pointer">
                        <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                          Sofa Giường
                        </div>
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Kệ tivi
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Tủ Rượu
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div
                    className="flex items-center"
                    onClick={(e) => {
                      e.currentTarget.firstElementChild?.classList.toggle(
                        "!text-[#111111d9]",
                      );

                      e.currentTarget.lastElementChild?.children[0].classList.toggle(
                        "rotate-180",
                      );
                      e.currentTarget.nextElementSibling?.classList.toggle(
                        "pb-[30px]",
                      );
                      e.currentTarget.nextElementSibling?.classList.toggle(
                        "!h-auto",
                      );
                      e.currentTarget.parentElement?.classList.toggle(
                        "bg-[#0000000d]",
                      );
                      Array.from(
                        e.currentTarget.nextElementSibling?.children || [],
                      ).map((el) => {
                        el.firstElementChild?.classList.toggle("!pl-5");
                        el.firstElementChild?.classList.toggle("!opacity-100");
                      });
                    }}
                  >
                    <div className="flex-1 py-[15px] pl-5 uppercase text-[#666666D9] font-bold text-sm ">
                      Phòng Bếp
                    </div>
                    <div className="w-[50px] center-flex">
                      <FaAngleDown className="w-4.5 h-4.5 transition-all " />
                    </div>
                  </div>
                  <div className=" h-0 overflow-hidden">
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Bàn ăn
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Ghế Ăn
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Tủ Bếp
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div
                    className="flex items-center"
                    onClick={(e) => {
                      e.currentTarget.firstElementChild?.classList.toggle(
                        "!text-[#111111d9]",
                      );

                      e.currentTarget.lastElementChild?.children[0].classList.toggle(
                        "rotate-180",
                      );
                      e.currentTarget.nextElementSibling?.classList.toggle(
                        "pb-[30px]",
                      );
                      e.currentTarget.nextElementSibling?.classList.toggle(
                        "!h-auto",
                      );
                      e.currentTarget.parentElement?.classList.toggle(
                        "bg-[#0000000d]",
                      );
                      Array.from(
                        e.currentTarget.nextElementSibling?.children || [],
                      ).map((el) => {
                        el.firstElementChild?.classList.toggle("!pl-5");
                        el.firstElementChild?.classList.toggle("!opacity-100");
                      });
                    }}
                  >
                    <div className="flex-1 py-[15px] pl-5 uppercase text-[#666666D9] font-bold text-sm ">
                      Phòng ngủ
                    </div>
                    <div className="w-[50px] center-flex">
                      <FaAngleDown className="w-4.5 h-4.5 transition-all " />
                    </div>
                  </div>
                  <div className=" h-0 overflow-hidden">
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Giường ngủ
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Tủ Áo
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Bàn Phấn
                      </div>
                    </div>
                    <div className="pl-2 cursor-pointer">
                      <div className="p-0 opacity-0 py-[5px] transition-all text-base text-[#666] font-medium duration-300">
                        Tab đầu giường
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center">
                    <div className="flex-1 py-[15px] pl-5 uppercase text-[#666666D9] font-bold text-sm ">
                      Khuyến mại
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center">
                    <div className="flex-1 py-[15px] pl-5 uppercase text-[#666666D9] font-bold text-sm ">
                      Đăng nhập
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="absolute top-0 right-0 w-10 h-10 center-flex"
                onClick={() => setOpenNav(false)}
              >
                <FaXmark className="w-7 h-7 text-[#777]" />
              </div>
            </Drawer>
          </>
          {/* logo */}
          <div className="w-[166px] h-[70px] sm:h-[91px] mx-[15px] md:mr-[30px] md:ml-0">
            <a href="http://localhost:3000/">
              <img
                className="h-full w-auto mx-auto md:mx-0"
                src="https://noithathdhome.com/wp-content/uploads/2020/05/logo-duy.png"
                alt="logo"
              />
            </a>
          </div>
          <>
            {/* cart - mobile */}
            <div className="flex-1 shrink flex md:hidden items-center justify-end">
              <div className="pl-2.5 " onClick={() => setOpenCart(true)}>
                <strong className=" rounded-none font-bold my-1 border-2 group-hover:bg-[#ec6b08] group-hover:text-white border-[#ec6b08] text-[#ec6b08] relative inline-block align-middle text-center w-7 h-7 text-xs leading-[1.9em] after:transition-[height] after:duration-100 after:ease-out after:bottom-full after:mb-0 after:ml-[-7px] after:h-[8px] group-hover:after:h-[10px] after:w-[14px] after:left-1/2 after:absolute after:pointer-events-none after:border-2 after:border-[#ec6b08] after:rounded-t-[99px] after:border-b-0">
                  0
                </strong>
              </div>
            </div>
            {/* Drawer Cart */}
            <Drawer
              title={false}
              placement={"right"}
              closable={false}
              onClose={() => setOpenCart(false)}
              open={openCart}
              size="65%"
              styles={{
                body: {
                  padding: "30px",
                },
                mask: {
                  backdropFilter: "none",
                  WebkitBackdropFilter: "none",
                  background: "rgba(0,0,0,0.45)",
                },
              }}
              className="relative"
            >
              <div className="w-full h-full">
                <div className="">
                  <h5 className="text-lg text-center font-bold text-[#555] uppercase mb2.5">
                    Giỏ Hàng
                  </h5>
                  <div className="max-w-[30px] h-[3px] mx-auto my-4 bg-[#0000001a]"></div>
                </div>
                <div>
                  <p className="mb-5 text-base text-[#777] text-center">
                    Chưa có sản phẩm trong giỏ hàng.
                  </p>
                </div>
              </div>
              <div
                className="absolute top-0 right-0 w-10 h-10 center-flex"
                onClick={() => setOpenCart(false)}
              >
                <FaXmark className="w-7 h-7 text-[#777]" />
              </div>
            </Drawer>
          </>
          {/* search */}
          <div className="hidden md:flex flex-1 items-center">
            <div className="w-[66%] h-[33px] relative ">
              <input
                type="text"
                placeholder="Tìm kiếm..."
                className="w-full h-full  px-[10px] border border-black/9 outline-none rounded-full text-[#777] bg-black/3 text-sm"
              />
              <div className="h-full px-3 absolute top-0 right-0 center-flex">
                <LuSearch className="w-4 h-[18px]" />
              </div>
            </div>
          </div>
          {/* contact - cart */}
          <Popover
            align={{ offset: [0, -10] }}
            placement="bottomRight"
            content={
              <div className="p-5 min-w-[260px] divide-y divide-[#ddd] border-2 border-[#ddd]">
                <p className="text-[#777] text-base">
                  Chưa có sản phẩm trong giỏ hàng.
                </p>
              </div>
            }
          >
            <div className="hidden md:flex items-center">
              <div className="mr-[7px]">
                <p className="py-[10px] flex items-center gap-[5px] animate-[my_800ms_infinite]">
                  <FaPhone className="w-5 h-5" />
                  <span className="text-base font-bold ">096 921 32 11</span>
                </p>
              </div>
              <div className="border-l border-black/10 h-[30px] align-middle relative mx-[7.5px]" />
              <div className="ml-[7px] flex items-center group cursor-pointer">
                <div className="text-[#666666d9] text-[14px] uppercase font-bold">
                  Giỏ hàng / <span className="lowercase">0₫</span>
                </div>
                <div className="pl-[10px] ">
                  <strong className=" rounded-none font-bold my-1 border-2 group-hover:bg-[#ec6b08] group-hover:text-white border-[#ec6b08] text-[#ec6b08] relative inline-block align-middle text-center w-7 h-7 text-xs leading-[1.9em] after:transition-[height] after:duration-100 after:ease-out after:bottom-full after:mb-0 after:ml-[-7px] after:h-[8px] group-hover:after:h-[10px] after:w-[14px] after:left-1/2 after:absolute after:pointer-events-none after:border-2 after:border-[#ec6b08] after:rounded-t-[99px] after:border-b-0">
                    0
                  </strong>
                </div>
              </div>
            </div>
          </Popover>
        </div>
      </div>
      {/* navigation */}
      <nav className="hidden md:block bg-[#424242]">
        <ul className="container-custom flex items-center gap-x-3.5 flex-wrap">
          <li
            onClick={() => router.push(config.routes.home)}
            className="py-[10px] flex items-center cursor-pointer group"
          >
            <span className="uppercase text-white/80 font-bold text-[14px] group-hover:text-white">
              Trang chủ
            </span>
          </li>
          <li className="py-[10px] flex items-center cursor-pointer group">
            <span className="uppercase text-white/80 font-bold text-[14px] group-hover:text-white">
              Giới thiệu
            </span>
          </li>
          <Popover
            align={{ offset: [0, 0] }}
            placement="bottomLeft"
            content={
              <div className="p-5 min-w-[260px] divide-y divide-[#ddd] border-2 border-[#ddd]">
                <div className="override-link transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  <Link href={config.routes.designProject}>Dự Án Thiết Kế</Link>
                </div>
                <div className="override-link transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  <Link href={config.routes.constructionProject}>
                    Dự Án Thi Công
                  </Link>
                </div>
              </div>
            }
          >
            <li className="py-[10px] flex items-center cursor-pointer group">
              <span className="uppercase text-white/80 font-bold text-[14px] group-hover:text-white">
                Dự án
              </span>
              <FaChevronDown className="w-[10px] h-full ml-1 text-white/80 group-hover:text-white" />
            </li>
          </Popover>
          <Popover
            align={{ offset: [0, 0] }}
            placement="bottomLeft"
            content={
              <div className="p-5 min-w-[260px] divide-y divide-[#ddd] border-2 border-[#ddd]">
                <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  Sofa Gỗ Óc Chó
                </div>
                <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  Kệ Tivi Gỗ Óc Chó
                </div>
                <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  Kệ Trang Trí Gỗ Óc Chó
                </div>
                <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  Bàn Ăn Gỗ Óc Chó
                </div>
                <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  Bàn Trà Gỗ Óc Chó
                </div>
                <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  Giường Ngủ Gỗ Óc Chó
                </div>
              </div>
            }
          >
            <li className="py-[10px] flex items-center cursor-pointer group">
              <span className="uppercase text-white/80 font-bold text-[14px] group-hover:text-white">
                Nội thất gỗ óc chó
              </span>
              <FaChevronDown className="w-[10px] h-full ml-1 text-white/80 group-hover:text-white" />
            </li>
          </Popover>
          <Popover
            align={{ offset: [0, 0] }}
            placement="bottomLeft"
            content={
              <div className="p-5 min-w-[260px] w-[350px] flex border-2 border-[#ddd]">
                <div className="divide-y divide-[#ddd] flex-1">
                  <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-bold">
                    Sofa Gỗ
                  </div>
                  <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                    Sofa Gỗ Óc Chó
                  </div>
                  <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                    Sofa Gỗ Sồi
                  </div>
                  <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                    Sofa Gỗ Hương
                  </div>
                  <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                    Sofa Gỗ Gõ Đỏ
                  </div>
                  <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                    Sofa Gỗ Mun
                  </div>
                  <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                    Sofa Giường
                  </div>
                </div>
                <div className="divide-y divide-[#ddd] flex-1">
                  <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                    Kệ tivi
                  </div>
                  <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                    Tủ Rượu
                  </div>
                </div>
              </div>
            }
          >
            <li className="py-[10px] flex items-center cursor-pointer group">
              <span className="uppercase text-white/80 font-bold text-[14px] group-hover:text-white">
                Phòng khách
              </span>
              <FaChevronDown className="w-[10px] h-full ml-1 text-white/80 group-hover:text-white" />
            </li>
          </Popover>
          <Popover
            align={{ offset: [0, 0] }}
            placement="bottomLeft"
            content={
              <div className="p-5 min-w-[260px] divide-y divide-[#ddd] border-2 border-[#ddd]">
                <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  Dự Án Thiết Kế
                </div>
                <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  Dự Án Thi Công
                </div>
              </div>
            }
          >
            <li className="py-[10px] flex items-center cursor-pointer group">
              <span className="uppercase text-white/80 font-bold text-[14px] group-hover:text-white">
                Phòng bếp
              </span>
              <FaChevronDown className="w-[10px] h-full ml-1 text-white/80 group-hover:text-white" />
            </li>
          </Popover>
          <Popover
            align={{ offset: [0, 0] }}
            placement="bottomLeft"
            content={
              <div className="p-5 min-w-[260px] divide-y divide-[#ddd] border-2 border-[#ddd]">
                <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  Dự Án Thiết Kế
                </div>
                <div className="text-[#666666d9] hover:text-[#111111d9] transition-all cursor-pointer mx-2.5 py-2.5 text-base font-medium">
                  Dự Án Thi Công
                </div>
              </div>
            }
          >
            <li className="py-[10px] flex items-center cursor-pointer group">
              <span className="uppercase text-white/80 font-bold text-[14px] group-hover:text-white">
                Phòng ngủ
              </span>
              <FaChevronDown className="w-[10px] h-full ml-1 text-white/80 group-hover:text-white" />
            </li>
          </Popover>
          <li className="py-[10px] flex items-center cursor-pointer group">
            <span className="uppercase text-white/80 font-bold text-[14px] group-hover:text-white">
              Khuyến mại
            </span>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;

<header>
  <div className="h-10"></div>
  <div></div>
  <div></div>
</header>;
