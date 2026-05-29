@import "tailwindcss";

@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Fira+Code:wght@400;500;600&display=swap');

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Sora", sans-serif;
  --font-mono: "Fira Code", ui-monospace, monospace;
}

@layer utilities {
  .glow-border {
    box-shadow: 0 0 15px rgba(245, 166, 35, 0.1);
  }
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #0A0A0A;
  color: #FFFFFF;
  font-family: var(--font-sans);
}

/* Redesign colors */
.bg-primary {
  background-color: #0A0A0A;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #0A0A0A;
}
::-webkit-scrollbar-thumb {
  background: #22252a;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #F5A623;
}

/* Shimmer Animation Effect */
@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
.shimmer-hover {
  position: relative;
  overflow: hidden;
}
.shimmer-hover::after {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  transform: translateX(-100%);
  background-image: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 255, 255, 0.15) 20%,
    rgba(255, 255, 255, 0.3) 60%,
    rgba(255, 255, 255, 0) 100%
  );
  content: '';
}
.shimmer-hover:hover::after {
  animation: shimmer 1.5s infinite;
}

/* Clean Custom Circular Gauge */
.gauge-con {
  position: relative;
  width: 120px;
  height: 120px;
}
.gauge-svg {
  transform: rotate(-90deg);
}

/* Viewport Entrance Animations */
.reveal-entry {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal-entry.revealed {
  opacity: 1;
  transform: translateY(0);
}
