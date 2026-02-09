/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";

import * as newsServices from "@/services/news";

function NewsList() {
  const [res, setRes] = useState<any>(null);
  useEffect(() => {
    newsServices
      .getQuery({ limit: 3 })
      .then((res) => setRes(res))
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return (
    <>
      {res?.data.map((newsItem: News) => (
        <div
          key={newsItem.id}
          className="flex flex-col sm:flex-row group cursor-pointer"
        >
          <div className="ww-full sm:w-[32%] shrink-0 h-[129px] overflow-hidden">
            <img
              src={newsItem.image}
              alt={newsItem.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 px-0 sm:px-5 pt-2 pb-4 h-[129px] overflow-hidden flex flex-col">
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
      ))}
    </>
  );
}

export default NewsList;
