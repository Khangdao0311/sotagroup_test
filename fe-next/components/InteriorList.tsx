/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";

import * as interiorServices from "@/services/interior";

function InteriorList() {
  const [res, setRes] = useState<any>(null);
  useEffect(() => {
    interiorServices
      .getQuery({ limit: 8 })
      .then((res) => setRes(res))
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
      {res?.data.map((interior: Interior) => (
        <div key={interior.id} className="px-[15px] pb-[30px] cursor-pointer">
          <div className="h-full relative bg-white shadow-[0px_3px_6px_-4px_rgba(0,0,0,0.16),0px_3px_6px_rgba(0,0,0,0.23)] hover:shadow-[0px_10px_20px_rgba(0,0,0,0.19),0px_6px_6px_rgba(0,0,0,0.22)] transition-all duration-300">
            <img
              className="w-full h-64 object-cover"
              src={interior.image}
              alt={interior.name}
            />
            <div className="p-2.5 pb-5">
              <div className="h-[45px]">
                <p className="my-0.5 text-sm text-center">{interior.name}</p>
              </div>
              <div>
                {interior.is_contact ? (
                  <div className="price center-flex">
                    <p className="text-sm text-[#ff0000]">Liên hệ</p>
                  </div>
                ) : (
                  <>
                    {interior.discountValue > 0 ? (
                      <div className="price center-flex flex-wrap">
                        <del className="mr-1 opacity-60 font-normal text-[#111] text-sm">
                          {interior.originalPrice.toLocaleString("vi-VN")}₫
                        </del>
                        <p className="text-sm font-bold text-[#ff0000]">
                          {interior.projectType === "person"
                            ? (
                                interior.originalPrice / interior.discountValue
                              ).toLocaleString("vi-VN")
                            : (
                                interior.originalPrice - interior.discountValue
                              ).toLocaleString("vi-VN")}
                          ₫
                        </p>
                      </div>
                    ) : (
                      <div className="price center-flex">
                        <p className="text-sm font-bold text-[#111]">
                          {interior.originalPrice.toLocaleString("vi-VN")}₫
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
            {!interior.is_contact && interior.discountValue > 0 && (
              <div className="absolute z-10 mt-[30px] top-0 -left-1.5 w-11 h-11 center-flex bg-[#ff0000] rounded-full p-0.5  text-white font-bold text-base">
                -
                {Math.round(
                  (interior.discountValue / interior.originalPrice) * 100,
                )}
                %
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default InteriorList;
