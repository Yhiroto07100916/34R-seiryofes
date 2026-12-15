<template>
  <div class="home-film-layer" aria-hidden="true">
    <svg class="home-film-svg" viewBox="0 0 1000 2400" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="film-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#777" />
          <stop offset=".18" stop-color="#f4f4f4" />
          <stop offset=".5" stop-color="#bcbcbc" />
          <stop offset=".82" stop-color="#f5f5f5" />
          <stop offset="1" stop-color="#777" />
        </linearGradient>
      </defs>
      <g class="film-segment">
        <path class="film-edge" d="M-90 120 C170 20 260 390 560 420 S850 230 1090 360" />
        <path class="film-body" d="M-90 120 C170 20 260 390 560 420 S850 230 1090 360" />
        <path class="film-perforation" d="M-90 84 C170 -16 260 354 560 384 S850 194 1090 324" />
        <path class="film-perforation" d="M-90 156 C170 56 260 426 560 456 S850 266 1090 396" />
      </g>
      <g class="film-segment">
        <path class="film-edge" d="M1090 920 C820 760 710 1080 430 1130 S120 930 -90 1080" />
        <path class="film-body" d="M1090 920 C820 760 710 1080 430 1130 S120 930 -90 1080" />
        <path class="film-perforation" d="M1090 884 C820 724 710 1044 430 1094 S120 894 -90 1044" />
        <path class="film-perforation" d="M1090 956 C820 796 710 1116 430 1166 S120 966 -90 1116" />
      </g>
      <g class="film-segment">
        <path class="film-edge" d="M-90 1740 C180 1560 330 1900 590 1850 S850 1600 1090 1780" />
        <path class="film-body" d="M-90 1740 C180 1560 330 1900 590 1850 S850 1600 1090 1780" />
        <path class="film-perforation" d="M-90 1704 C180 1524 330 1864 590 1814 S850 1564 1090 1744" />
        <path class="film-perforation" d="M-90 1776 C180 1596 330 1936 590 1886 S850 1636 1090 1816" />
      </g>
      <g class="film-segment">
        <path class="film-edge" d="M1090 2220 C830 2040 700 2310 430 2340 S120 2180 -90 2320" />
        <path class="film-body" d="M1090 2220 C830 2040 700 2310 430 2340 S120 2180 -90 2320" />
        <path class="film-perforation" d="M1090 2184 C830 2004 700 2274 430 2304 S120 2144 -90 2284" />
        <path class="film-perforation" d="M1090 2256 C830 2076 700 2346 430 2376 S120 2216 -90 2356" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.home-film-layer {
  position: absolute;
  z-index: 0;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.home-film-svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.film-edge {
  fill: none;
  stroke: #171719;
  stroke-width: 82;
  stroke-linecap: butt;
}
.film-body {
  fill: none;
  stroke: url(#film-sheen);
  stroke-width: 68;
  stroke-linecap: butt;
}
.film-perforation {
  fill: none;
  stroke: #555;
  stroke-width: 5;
  stroke-dasharray: 2 27;
  stroke-linecap: round;
  opacity: .9;
}
@media (max-width: 640px) {
  .film-edge { stroke-width: 58; }
  .film-body { stroke-width: 46; }
  .film-perforation { stroke-width: 3.5; stroke-dasharray: 2 19; }
}
</style>
