<template>
  <div class="home-film-layer" aria-hidden="true">
    <svg
      class="home-film-svg"
      viewBox="0 0 1000 3000"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="motion-film-base" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#171719" />
          <stop offset=".08" stop-color="#4a4a4a" />
          <stop offset=".2" stop-color="#222" />
          <stop offset=".5" stop-color="#111" />
          <stop offset=".8" stop-color="#292929" />
          <stop offset=".93" stop-color="#555" />
          <stop offset="1" stop-color="#171719" />
        </linearGradient>
        <linearGradient id="motion-film-frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f1f1f1" />
          <stop offset=".48" stop-color="#bcbcbc" />
          <stop offset="1" stop-color="#e5e5e5" />
        </linearGradient>
        <filter id="film-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <g class="film-artwork">
        <path class="film-shadow" d="M90 -120 C340 70 790 210 780 480 C770 740 180 720 190 1010 C200 1300 850 1270 820 1570 C790 1870 160 1850 180 2150 C200 2450 800 2480 900 2760 L970 3140" />

        <path class="film-ribbon" d="M90 -120 C340 70 790 210 780 480 C770 740 180 720 190 1010 C200 1300 850 1270 820 1570 C790 1870 160 1850 180 2150 C200 2450 800 2480 900 2760 L970 3140" />
        <path class="film-inner" d="M90 -120 C340 70 790 210 780 480 C770 740 180 720 190 1010 C200 1300 850 1270 820 1570 C790 1870 160 1850 180 2150 C200 2450 800 2480 900 2760 L970 3140" />

        <path class="film-frame-track" d="M90 -120 C340 70 790 210 780 480 C770 740 180 720 190 1010 C200 1300 850 1270 820 1570 C790 1870 160 1850 180 2150 C200 2450 800 2480 900 2760 L970 3140" />

        <path class="film-perforations" d="M90 -190 C340 0 790 140 780 410 C770 670 180 650 190 940 C200 1230 850 1200 820 1500 C790 1800 160 1780 180 2080 C200 2380 800 2410 900 2690 L970 3070" />
        <path class="film-perforations" d="M90 -50 C340 140 790 280 780 550 C770 810 180 790 190 1080 C200 1370 850 1340 820 1640 C790 1940 160 1920 180 2220 C200 2520 800 2550 900 2830 L970 3210" />

        <path class="film-edge-highlight" d="M90 -120 C340 70 790 210 780 480 C770 740 180 720 190 1010 C200 1300 850 1270 820 1570 C790 1870 160 1850 180 2150 C200 2450 800 2480 900 2760 L970 3140" />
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

.film-shadow {
  fill: none;
  stroke: #000;
  stroke-width: 190;
  opacity: .12;
  filter: url(#film-shadow);
}

.film-ribbon {
  fill: none;
  stroke: #080808;
  stroke-width: 174;
  stroke-linecap: butt;
  stroke-linejoin: round;
}

.film-inner {
  fill: none;
  stroke: url(#motion-film-base);
  stroke-width: 160;
  stroke-linecap: butt;
  stroke-linejoin: round;
}

.film-frame-track {
  fill: none;
  stroke: url(#motion-film-frame);
  stroke-width: 124;
  stroke-dasharray: 158 13;
  stroke-linecap: butt;
  stroke-linejoin: round;
  opacity: .92;
}

.film-perforations {
  fill: none;
  stroke: #050505;
  stroke-width: 13;
  stroke-dasharray: 13 25;
  stroke-linecap: butt;
  stroke-linejoin: round;
}

.film-edge-highlight {
  fill: none;
  stroke: rgba(255, 255, 255, .2);
  stroke-width: 2;
  stroke-linecap: round;
}

@media (max-width: 640px) {
  .film-ribbon { stroke-width: 116; }
  .film-inner { stroke-width: 104; }
  .film-frame-track {
    stroke-width: 78;
    stroke-dasharray: 104 10;
  }
  .film-perforations {
    stroke-width: 9;
    stroke-dasharray: 9 18;
  }
}
</style>
