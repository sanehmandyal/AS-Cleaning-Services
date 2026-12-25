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
    <div className="flex items-center gap-2 sm:gap-2.5 select-none group min-w-0">
      <div className="relative shrink-0 transition-transform duration-300 group-hover:scale-105">
        <LogoIcon className={size === "large" ? "w-12 h-12 sm:w-14 sm:h-14" : size === "small" ? "w-8 h-8 sm:w-9 sm:h-9" : "w-9 h-9 sm:w-11 sm:h-11"} />
      </div>
      <div className="flex flex-col justify-center leading-tight min-w-0">
        <span
          className={`font-display font-extrabold tracking-tight truncate ${
            size === "large"
              ? "text-base sm:text-xl"
              : size === "small"
              ? "text-xs sm:text-sm"
              : "text-sm sm:text-base"
          } ${isLight ? "text-white" : "text-[#0F172A]"}`}
        >
          AS <span className={isLight ? "text-sky-300" : "text-[#0284C7]"}>FULL HOME</span>
        </span>
        <span
          className={`font-display font-bold tracking-wider uppercase truncate ${
            size === "large"
              ? "text-[10px] sm:text-xs"
              : size === "small"
              ? "text-[8.5px] sm:text-[10px]"
              : "text-[9px] sm:text-[10.5px]"
          } ${isLight ? "text-sky-200" : "text-slate-600"}`}
        >
          DEEP CLEANING SERVICE
        </span>
        {showTagline && size === "large" && (
          <span
            className={`hidden sm:block font-semibold tracking-[0.16em] uppercase mt-1 text-[9px] ${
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
