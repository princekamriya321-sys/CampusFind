const Logo = ({ variant = "dark" }) => {
  // variant="dark" is for dark backgrounds (Navbar) -> white title, light-slate subtitle
  // variant="light" is for light backgrounds (Footer) -> deep navy title & subtitle
  const isDarkBg = variant === "dark";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Location Pin + Miner's Lantern Emblem */}
      <svg
        width="38"
        height="44"
        viewBox="0 0 84 98"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Outer Pin */}
        <path
          d="M42 2C20.46 2 3 19.46 3 41C3 66.2 42 95 42 95C42 95 81 66.2 81 41C81 19.46 63.54 2 42 2Z"
          fill="#102341"
          stroke={isDarkBg ? "#334155" : "none"}
          strokeWidth={isDarkBg ? "2" : "0"}
        />
        {/* Warm Cream Inner Circle */}
        <circle cx="42" cy="40" r="28" fill="#FDF3DC" />

        {/* Lantern Top Handle */}
        <path
          d="M34 25C34 19.5 50 19.5 50 25"
          stroke="#102341"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Lantern Cap */}
        <path d="M31 28L35 23H49L53 28H31Z" fill="#102341" />
        <rect x="29" y="28" width="26" height="3.5" rx="1.75" fill="#102341" />

        {/* Lantern Glowing Glass */}
        <rect x="33" y="33" width="18" height="17" rx="3" fill="#F59E0B" />
        {/* Inner Flame */}
        <path
          d="M42 36C42 36 37.5 41 37.5 44.5C37.5 47 39.5 48.5 42 48.5C44.5 48.5 46.5 47 46.5 44.5C46.5 41 42 36 42 36Z"
          fill="#FFFBEB"
        />
        {/* Side Guard Bars */}
        <line x1="33" y1="33" x2="33" y2="50" stroke="#102341" strokeWidth="2.5" />
        <line x1="51" y1="33" x2="51" y2="50" stroke="#102341" strokeWidth="2.5" />

        {/* Lantern Base */}
        <rect x="28" y="50" width="28" height="6" rx="2.5" fill="#102341" />

        {/* Glow Rays */}
        <line
          x1="21"
          y1="38"
          x2="26"
          y2="40"
          stroke="#F59E0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <line
          x1="20"
          y1="46"
          x2="26"
          y2="45"
          stroke="#F59E0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <line
          x1="63"
          y1="38"
          x2="58"
          y2="40"
          stroke="#F59E0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <line
          x1="64"
          y1="46"
          x2="58"
          y2="45"
          stroke="#F59E0B"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Typography */}
      <div className="flex flex-col leading-none">
        <span
          className={`text-xl font-extrabold tracking-tight ${
            isDarkBg ? "text-white" : "text-[#102341]"
          }`}
        >
          Lost &amp; Found
        </span>
        <span
          className={`text-[10px] font-bold tracking-[0.22em] uppercase mt-1 ${
            isDarkBg ? "text-amber-300/90" : "text-[#102341]/80"
          }`}
        >
          IIT (ISM) DHANBAD
        </span>
      </div>
    </div>
  );
};

export default Logo;