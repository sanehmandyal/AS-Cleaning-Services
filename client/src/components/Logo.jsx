import React from "react";
import { Link } from "react-router-dom";

export const LogoIcon = ({ className = "w-10 h-10", alt = "AS Full Deep Home Cleaning Service Logo" }) => {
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
      <div className="flex flex-col justify-center leading-none min-w-0">
        <span
          className={`font-display font-extrabold tracking-tight leading-tight whitespace-nowrap ${
            size === "large"
              ? "text-base sm:text-xl"
              : size === "small"
              ? "text-[11px] sm:text-sm"
              : "text-xs sm:text-sm xl:text-base"
          } ${isLight ? "text-white" : "text-[#0F172A]"}`}
        >
          AS <span className="text-[#0284C7]">FULL DEEP HOME</span>
        </span>
        <span
          className={`font-bold uppercase tracking-[0.14em] leading-tight whitespace-nowrap mt-0.5 ${
            size === "large"
              ? "text-[10px] sm:text-xs"
              : size === "small"
              ? "text-[8px] sm:text-[9.5px]"
              : "text-[8.5px] sm:text-[10px]"
          } ${isLight ? "text-sky-300" : "text-[#0284C7]"}`}
        >
          CLEANING SERVICE
        </span>
        {showTagline && size === "large" && (
          <span
            className={`hidden sm:block font-semibold tracking-[0.16em] uppercase mt-1 text-[8.5px] ${
              isLight ? "text-slate-300" : "text-slate-500"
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
