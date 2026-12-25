import React from "react";
import { Link } from "react-router-dom";

export const LogoIcon = ({ className = "w-10 h-10", alt = "AS Full Home Deep Cleaning Service Logo" }) => {
  return (
    <img
      src="/images/logo.png"
      alt={alt}
      className={`object-contain rounded-full drop-shadow-xs shrink-0 select-none ${className}`}
      loading="eager"
      decoding="async"
    />
  );
};

export const Logo = ({ variant = "dark", size = "normal", showTagline = true, to = "/" }) => {
  const isLight = variant === "light";
  
  const content = (
    <div className="flex items-center gap-1.5 sm:gap-2.5 select-none group min-w-0">
      <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-105">
        <LogoIcon className={size === "large" ? "w-11 h-11 sm:w-14 sm:h-14" : size === "small" ? "w-8 h-8" : "w-8 h-8 sm:w-10 sm:h-10"} />
      </div>
      <div className="flex flex-col justify-center leading-[1.12] min-w-0">
        <span
          className={`font-sans font-extrabold tracking-tight whitespace-nowrap ${
            size === "large"
              ? "text-base sm:text-xl"
              : size === "small"
              ? "text-[11.5px] sm:text-sm"
              : "text-[12px] sm:text-[15px] xl:text-base"
          } ${isLight ? "text-white" : "text-[#0F172A]"}`}
        >
          AS <span className={isLight ? "text-sky-300" : "text-[#0284C7]"}>Full Home</span>
        </span>
        <span
          className={`font-sans font-bold tracking-tight whitespace-nowrap ${
            size === "large"
              ? "text-xs sm:text-sm"
              : size === "small"
              ? "text-[10px] sm:text-xs"
              : "text-[10.5px] sm:text-[12px] xl:text-[13px]"
          } ${isLight ? "text-sky-200" : "text-[#0284C7]"}`}
        >
          Deep Cleaning Service
        </span>
        {showTagline && size === "large" && (
          <span
            className={`hidden sm:block font-semibold tracking-[0.14em] uppercase mt-1 text-[9px] ${
              isLight ? "text-sky-400" : "text-[#0284C7]"
            }`}
          >
            CLEAN SPACES • HEALTHY LIVES
          </span>
        )}
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="inline-block">
        {content}
      </Link>
    );
  }

  return content;
};

export default Logo;
