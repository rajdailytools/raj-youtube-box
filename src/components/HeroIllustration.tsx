import React from 'react';

export const HeroIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-[600px] mx-auto select-none" aria-hidden="true">
      {/* Subtle soft red radial ambient backdrop */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#FFF4F2] via-[#FFFFFF] to-[#FFE8E5]/60 dark:from-[#261416] dark:via-[#141820] dark:to-[#1E1418] -z-10" />

      <svg
        viewBox="0 0 640 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_20px_45px_rgba(32,36,43,0.08)] dark:drop-shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
        role="img"
        aria-label="Creator studio monitor showing video thumbnails, analytics growth chart, and editing timeline"
      >
        <defs>
          <linearGradient id="heroRedGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E62117" />
            <stop offset="100%" stopColor="#FF7770" />
          </linearGradient>
          <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E62117" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FF7770" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id="heroCoralSoft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF4F2" />
            <stop offset="100%" stopColor="#FFE4E0" />
          </linearGradient>
          <linearGradient id="thumb1Grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF7770" />
            <stop offset="100%" stopColor="#E62117" />
          </linearGradient>
          <linearGradient id="thumb2Grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2B3340" />
            <stop offset="100%" stopColor="#465063" />
          </linearGradient>
        </defs>

        {/* Soft geometric background shapes */}
        <circle cx="548" cy="76" r="54" fill="#FFF4F2" className="dark:fill-[#2B1719]" />
        <circle cx="84" cy="396" r="42" fill="#FFF4F2" className="dark:fill-[#2B1719]" />
        <rect
          x="52"
          y="46"
          width="536"
          height="356"
          rx="26"
          fill="#FFFFFF"
          stroke="#E9EAEE"
          strokeWidth="2"
          className="dark:fill-[#1A1F29] dark:stroke-[#2A3140]"
        />

        {/* Monitor stand */}
        <path
          d="M278 402H362L376 444H264L278 402Z"
          fill="#E9EAEE"
          className="dark:fill-[#252C3A]"
        />
        <rect
          x="228"
          y="442"
          width="184"
          height="12"
          rx="6"
          fill="#D7DBE2"
          className="dark:fill-[#2F3748]"
        />

        {/* Monitor Top Window Bar */}
        <rect
          x="64"
          y="58"
          width="512"
          height="36"
          rx="12"
          fill="#F8F9FB"
          className="dark:fill-[#141820]"
        />
        <circle cx="84" cy="76" r="4.5" fill="#E62117" />
        <circle cx="98" cy="76" r="4.5" fill="#FF7770" />
        <circle cx="112" cy="76" r="4.5" fill="#D5D9E0" className="dark:fill-[#3A4356]" />
        <rect
          x="138"
          y="69"
          width="142"
          height="14"
          rx="7"
          fill="#FFFFFF"
          stroke="#E9EAEE"
          className="dark:fill-[#1A1F29] dark:stroke-[#2A3140]"
        />
        <rect x="148" y="74" width="66" height="4" rx="2" fill="#9AA2AF" />
        <rect x="498" y="67" width="64" height="18" rx="6" fill="url(#heroRedGrad)" />
        <rect x="512" y="74" width="36" height="4" rx="2" fill="#FFFFFF" />

        {/* Left Sidebar inside monitor */}
        <rect
          x="64"
          y="104"
          width="104"
          height="284"
          rx="14"
          fill="#F8F9FB"
          className="dark:fill-[#141820]"
        />
        {/* Active sidebar item */}
        <rect x="74" y="118" width="84" height="28" rx="8" fill="#FFF4F2" className="dark:fill-[#2E1719]" />
        <rect x="84" y="128" width="10" height="8" rx="2" fill="#E62117" />
        <rect x="100" y="130" width="46" height="4" rx="2" fill="#E62117" />
        {/* Secondary sidebar items */}
        <rect x="84" y="160" width="10" height="8" rx="2" fill="#CBD1DC" className="dark:fill-[#3A4356]" />
        <rect x="100" y="162" width="42" height="4" rx="2" fill="#9AA2AF" />
        <rect x="84" y="186" width="10" height="8" rx="2" fill="#CBD1DC" className="dark:fill-[#3A4356]" />
        <rect x="100" y="188" width="48" height="4" rx="2" fill="#9AA2AF" />
        <rect x="84" y="212" width="10" height="8" rx="2" fill="#CBD1DC" className="dark:fill-[#3A4356]" />
        <rect x="100" y="214" width="36" height="4" rx="2" fill="#9AA2AF" />

        {/* Mini Subscriber Progress Block in sidebar */}
        <rect
          x="74"
          y="252"
          width="84"
          height="124"
          rx="10"
          fill="#FFFFFF"
          stroke="#E9EAEE"
          className="dark:fill-[#1A1F29] dark:stroke-[#2A3140]"
        />
        <rect x="84" y="264" width="44" height="5" rx="2.5" fill="#69717C" />
        <rect x="84" y="276" width="58" height="10" rx="3" fill="#20242B" className="dark:fill-[#F3F5F8]" />
        {/* Bar chart inside sidebar card */}
        <rect x="86" y="330" width="8" height="32" rx="3" fill="#FFE0DC" className="dark:fill-[#3C2023]" />
        <rect x="98" y="320" width="8" height="42" rx="3" fill="#FFB5AE" className="dark:fill-[#5E282C]" />
        <rect x="110" y="310" width="8" height="52" rx="3" fill="#FF7770" />
        <rect x="122" y="298" width="8" height="64" rx="3" fill="#E62117" />
        <rect x="134" y="304" width="8" height="58" rx="3" fill="#FF7770" />

        {/* Main Center Workspace: Video Thumbnail & Player Preview */}
        <rect
          x="180"
          y="104"
          width="228"
          height="148"
          rx="14"
          fill="#FFFFFF"
          stroke="#E9EAEE"
          className="dark:fill-[#141820] dark:stroke-[#2A3140]"
        />
        {/* Video Thumbnail Surface */}
        <rect x="192" y="116" width="204" height="96" rx="10" fill="url(#thumb1Grad)" />
        {/* Abstract thumbnail grid pattern */}
        <circle cx="366" cy="140" r="24" fill="#FFFFFF" fillOpacity="0.14" />
        <circle cx="218" cy="196" r="18" fill="#FFFFFF" fillOpacity="0.12" />
        {/* Crisp Play Button */}
        <circle cx="294" cy="164" r="22" fill="#FFFFFF" />
        <path d="M289 155L304 164L289 173V155Z" fill="#E62117" />
        {/* Thumbnail timestamp badge */}
        <rect x="352" y="192" width="36" height="14" rx="4" fill="#20242B" fillOpacity="0.82" />
        <rect x="359" y="197" width="22" height="4" rx="2" fill="#FFFFFF" />
        {/* Video title & views lines */}
        <rect x="192" y="222" width="136" height="7" rx="3.5" fill="#20242B" className="dark:fill-[#F3F5F8]" />
        <rect x="192" y="234" width="88" height="5" rx="2.5" fill="#9AA2AF" />
        <rect x="346" y="224" width="50" height="14" rx="5" fill="#FFF4F2" className="dark:fill-[#2E1719]" />
        <rect x="355" y="229" width="32" height="4" rx="2" fill="#E62117" />

        {/* Right Panel: Analytics Growth Graph */}
        <rect
          x="420"
          y="104"
          width="156"
          height="148"
          rx="14"
          fill="#FFFFFF"
          stroke="#E9EAEE"
          className="dark:fill-[#141820] dark:stroke-[#2A3140]"
        />
        <rect x="434" y="118" width="68" height="6" rx="3" fill="#69717C" />
        <rect x="434" y="131" width="92" height="11" rx="3" fill="#20242B" className="dark:fill-[#F3F5F8]" />
        {/* Grid lines */}
        <line x1="434" y1="168" x2="562" y2="168" stroke="#E9EAEE" strokeDasharray="3 3" className="dark:stroke-[#2A3140]" />
        <line x1="434" y1="196" x2="562" y2="196" stroke="#E9EAEE" strokeDasharray="3 3" className="dark:stroke-[#2A3140]" />
        <line x1="434" y1="224" x2="562" y2="224" stroke="#E9EAEE" strokeDasharray="3 3" className="dark:stroke-[#2A3140]" />
        {/* Area under line */}
        <path
          d="M434 224 L434 212 C456 206, 468 188, 488 192 C508 196, 520 166, 540 162 L562 152 L562 224 Z"
          fill="url(#heroAreaGrad)"
        />
        {/* Smooth Growth Curve */}
        <path
          d="M434 212 C456 206, 468 188, 488 192 C508 196, 520 166, 540 162 L562 152"
          stroke="#E62117"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="562" cy="152" r="4.5" fill="#E62117" stroke="#FFFFFF" strokeWidth="2" />

        {/* Bottom Panel: Video Editing Timeline + Secondary Thumbnails */}
        <rect
          x="180"
          y="264"
          width="396"
          height="124"
          rx="14"
          fill="#F8F9FB"
          stroke="#E9EAEE"
          className="dark:fill-[#141820] dark:stroke-[#2A3140]"
        />
        {/* Timeline Header */}
        <rect x="194" y="276" width="84" height="6" rx="3" fill="#20242B" className="dark:fill-[#F3F5F8]" />
        <rect x="506" y="275" width="56" height="8" rx="4" fill="#E9EAEE" className="dark:fill-[#2A3140]" />

        {/* Timeline ruler ticks */}
        <g stroke="#CBD1DC" strokeWidth="1.5" className="dark:stroke-[#3A4356]">
          <line x1="196" y1="294" x2="562" y2="294" />
          <line x1="210" y1="290" x2="210" y2="298" />
          <line x1="260" y1="290" x2="260" y2="298" />
          <line x1="310" y1="290" x2="310" y2="298" />
          <line x1="360" y1="290" x2="360" y2="298" />
          <line x1="410" y1="290" x2="410" y2="298" />
          <line x1="460" y1="290" x2="460" y2="298" />
          <line x1="510" y1="290" x2="510" y2="298" />
        </g>

        {/* Video Track 1 clips */}
        <rect x="196" y="306" width="112" height="26" rx="7" fill="url(#heroRedGrad)" />
        <rect x="206" y="316" width="54" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.9" />
        <rect x="314" y="306" width="144" height="26" rx="7" fill="url(#thumb2Grad)" />
        <rect x="326" y="316" width="76" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="464" y="306" width="96" height="26" rx="7" fill="#FF7770" />
        <rect x="476" y="316" width="44" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.9" />

        {/* Audio Waveform Track 2 */}
        <rect x="196" y="340" width="364" height="28" rx="7" fill="#FFFFFF" stroke="#E9EAEE" className="dark:fill-[#1A1F29] dark:stroke-[#2A3140]" />
        <g fill="#FF7770" fillOpacity="0.72">
          <rect x="210" y="350" width="4" height="8" rx="2" />
          <rect x="220" y="346" width="4" height="16" rx="2" />
          <rect x="230" y="349" width="4" height="10" rx="2" />
          <rect x="240" y="345" width="4" height="18" rx="2" />
          <rect x="250" y="348" width="4" height="12" rx="2" />
          <rect x="260" y="351" width="4" height="6" rx="2" />
          <rect x="270" y="346" width="4" height="16" rx="2" />
          <rect x="280" y="344" width="4" height="20" rx="2" />
          <rect x="290" y="348" width="4" height="12" rx="2" />
          <rect x="300" y="346" width="4" height="16" rx="2" />
          <rect x="310" y="350" width="4" height="8" rx="2" />
          <rect x="320" y="345" width="4" height="18" rx="2" />
          <rect x="330" y="347" width="4" height="14" rx="2" />
          <rect x="340" y="349" width="4" height="10" rx="2" />
          <rect x="350" y="344" width="4" height="20" rx="2" />
          <rect x="360" y="347" width="4" height="14" rx="2" />
          <rect x="370" y="350" width="4" height="8" rx="2" />
          <rect x="380" y="346" width="4" height="16" rx="2" />
          <rect x="390" y="348" width="4" height="12" rx="2" />
          <rect x="400" y="345" width="4" height="18" rx="2" />
          <rect x="410" y="349" width="4" height="10" rx="2" />
          <rect x="420" y="347" width="4" height="14" rx="2" />
          <rect x="430" y="350" width="4" height="8" rx="2" />
          <rect x="440" y="346" width="4" height="16" rx="2" />
          <rect x="450" y="348" width="4" height="12" rx="2" />
          <rect x="460" y="345" width="4" height="18" rx="2" />
          <rect x="470" y="349" width="4" height="10" rx="2" />
          <rect x="480" y="347" width="4" height="14" rx="2" />
          <rect x="490" y="351" width="4" height="6" rx="2" />
          <rect x="500" y="346" width="4" height="16" rx="2" />
          <rect x="510" y="348" width="4" height="12" rx="2" />
          <rect x="520" y="345" width="4" height="18" rx="2" />
          <rect x="530" y="349" width="4" height="10" rx="2" />
          <rect x="540" y="350" width="4" height="8" rx="2" />
        </g>

        {/* Red Playhead needle */}
        <line x1="336" y1="292" x2="336" y2="372" stroke="#E62117" strokeWidth="2" />
        <polygon points="330,290 342,290 336,298" fill="#E62117" />

        {/* Floating Creator Tool Icon 1: Top-left Thumbnail 16:9 frame */}
        <g transform="translate(14, 92)">
          <rect
            width="64"
            height="58"
            rx="16"
            fill="#FFFFFF"
            stroke="#E9EAEE"
            strokeWidth="1.5"
            className="dark:fill-[#1F2532] dark:stroke-[#2F3748]"
          />
          <rect x="13" y="15" width="38" height="22" rx="5" fill="#FFF4F2" stroke="#E62117" strokeWidth="1.8" className="dark:fill-[#301719]" />
          <circle cx="24" cy="23" r="3" fill="#FF7770" />
          <path d="M18 33L27 25L34 31L40 26L46 33H18Z" fill="#E62117" />
          <rect x="19" y="43" width="26" height="4" rx="2" fill="#9AA2AF" />
        </g>

        {/* Floating Creator Tool Icon 2: Top-right Revenue/RPM Card */}
        <g transform="translate(556, 128)">
          <rect
            width="68"
            height="68"
            rx="18"
            fill="#FFFFFF"
            stroke="#E9EAEE"
            strokeWidth="1.5"
            className="dark:fill-[#1F2532] dark:stroke-[#2F3748]"
          />
          <circle cx="34" cy="28" r="14" fill="#FFF4F2" className="dark:fill-[#301719]" />
          <text
            x="34"
            y="33"
            textAnchor="middle"
            fill="#E62117"
            fontSize="15"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            $
          </text>
          <rect x="16" y="49" width="36" height="5" rx="2.5" fill="#20242B" className="dark:fill-[#F3F5F8]" />
        </g>

        {/* Floating Creator Tool Icon 3: Bottom-left Watch Time Clock */}
        <g transform="translate(22, 316)">
          <rect
            width="64"
            height="64"
            rx="16"
            fill="#FFFFFF"
            stroke="#E9EAEE"
            strokeWidth="1.5"
            className="dark:fill-[#1F2532] dark:stroke-[#2F3748]"
          />
          <circle cx="32" cy="32" r="16" fill="#FFF4F2" stroke="#E62117" strokeWidth="2" className="dark:fill-[#301719]" />
          <path d="M32 23V32L38 35" stroke="#E62117" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Floating Creator Tool Icon 4: Bottom-right Schedule Calendar */}
        <g transform="translate(554, 326)">
          <rect
            width="66"
            height="62"
            rx="16"
            fill="#FFFFFF"
            stroke="#E9EAEE"
            strokeWidth="1.5"
            className="dark:fill-[#1F2532] dark:stroke-[#2F3748]"
          />
          <rect x="16" y="16" width="34" height="30" rx="6" fill="#FFF4F2" stroke="#E62117" strokeWidth="1.8" className="dark:fill-[#301719]" />
          <path d="M16 25H50" stroke="#E62117" strokeWidth="1.8" />
          <line x1="25" y1="12" x2="25" y2="19" stroke="#E62117" strokeWidth="2" strokeLinecap="round" />
          <line x1="41" y1="12" x2="41" y2="19" stroke="#E62117" strokeWidth="2" strokeLinecap="round" />
          <rect x="23" y="30" width="6" height="6" rx="1.5" fill="#E62117" />
          <rect x="33" y="30" width="6" height="6" rx="1.5" fill="#FF7770" />
        </g>
      </svg>
    </div>
  );
};
