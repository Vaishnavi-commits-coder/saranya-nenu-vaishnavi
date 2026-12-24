import React from "react";
import brackets from "../brackets.png";
import arrowPink from "./images/doodles/arrow-pink.png";
import arcPink from "./images/doodles/arc-pink.png";
import { chapterOrganizers2027 } from "./data2027";

const ChapterOrganizers2027: React.FC = () => {
  return (
    <div
      className="w-full pt-5 pb-16 flex flex-col items-center px-2 relative"
      style={{ background: "#FFD6E8" }}
    >
      <img
        src={arrowPink}
        alt="arrow"
        className="hidden [@media(min-width:1300px)]:block absolute left-[20%] top-[64px] h-20 w-auto"
      />
      <div className="flex items-center gap-2 sm:gap-3 mt-8 sm:mt-10 mb-6 sm:mb-8 flex-wrap justify-center">
        <img src={brackets} alt="bracket" className="h-10 sm:h-12 md:h-16 w-auto" />

        <h2
          className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal tracking-tight 
          border-2 border-black px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-xl md:rounded-2xl text-center"
          style={{ backgroundColor: "#FF73B0" }}
        >
          Chapter Organizers
        </h2>

        <img src={brackets} alt="bracket" className="h-10 sm:h-12 md:h-16 w-auto scale-x-[-1]" />
      </div>

      <div className="relative z-10 w-full max-w-[960px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 px-4 justify-items-center">
        {chapterOrganizers2027.map((organizer) => (
          <div
            key={organizer.name}
            className="border-2 relative border-gray-400
            transition-all duration-300 hover:-translate-y-1 hover:shadow-sm
            w-full max-w-[260px] sm:max-w-[300px] flex flex-col items-center
            py-5 sm:py-6 md:py-8 px-4 sm:px-5 md:px-6"
            style={{ background: "#FFD6E8" }}
          >
            <div className="text-black text-center flex flex-col items-center">
              <img
                src={organizer.img}
                alt={organizer.name}
                className="w-[110px] h-[110px] sm:w-[140px] sm:h-[140px] md:w-[170px] md:h-[170px] object-cover rounded-full"
              />

              <h2
                className="text-lg font-semibold mt-4"
                style={{ fontFamily: '"Google Sans", sans-serif' }}
              >
                {organizer.name}
              </h2>

              <p
                className="text-sm text-gray-500"
                style={{ fontFamily: '"Google Sans", sans-serif' }}
              >
                Organizer
              </p>
            </div>

            <svg className="absolute h-6 w-6 -top-3 -left-3 text-black" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>

            <svg className="absolute h-6 w-6 -bottom-3 -left-3 text-black" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>

            <svg className="absolute h-6 w-6 -top-3 -right-3 text-black" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>

            <svg className="absolute h-6 w-6 -bottom-3 -right-3 text-black" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </div>
        ))}
      </div>

      <img
        src={arcPink}
        alt="arrow"
        className="hidden [@media(min-width:1300px)]:block absolute right-[1%] 2xl:right-[3%] bottom-[38px] h-36 w-auto pointer-events-none"
      />
    </div>
  );
};

export default ChapterOrganizers2027;
