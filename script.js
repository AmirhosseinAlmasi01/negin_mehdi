// ============================================
// HERO VIDEO AUTOPLAY FALLBACK
// Some mobile browsers need an explicit play() call
// even when muted + playsinline are set.
// ============================================
const heroVideo = document.querySelector(".hero-video");
if (heroVideo) {
  const tryPlay = () => heroVideo.play().catch(() => {});
  tryPlay();
  document.addEventListener("touchstart", tryPlay, { once: true, passive: true });
  document.addEventListener("click", tryPlay, { once: true });
}

// ============================================
// SCROLL REVEAL
// ============================================
const revealEls = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // slight stagger for items revealed together
        const delay = Array.from(entry.target.parentElement.querySelectorAll('[data-reveal]'))
          .indexOf(entry.target) * 60;
        setTimeout(() => entry.target.classList.add("is-visible"), delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
);

revealEls.forEach((el) => revealObserver.observe(el));

// ============================================
// SCROLL PROGRESS BAR
// ============================================
const progressFill = document.getElementById("progressFill");

function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressFill.style.width = pct + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// ============================================
// COUNTDOWN
// Wedding: Shahrivar 10, 1405 -> September 1, 2026, 19:00 Iran time (UTC+03:30)
// ============================================
const WEDDING_DATE = new Date("2026-09-01T19:00:00+03:30");

const elDays = document.getElementById("cd-days");
const elHours = document.getElementById("cd-hours");
const elMins = document.getElementById("cd-mins");
const elSecs = document.getElementById("cd-secs");

function toFaDigits(str) {
  const fa = ["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"];
  return String(str).replace(/[0-9]/g, (d) => fa[d]);
}

function pad(n) {
  return n < 10 ? "0" + n : "" + n;
}

function updateCountdown() {
  const now = new Date();
  let diff = WEDDING_DATE - now;

  if (diff <= 0) {
    elDays.textContent = toFaDigits("00");
    elHours.textContent = toFaDigits("00");
    elMins.textContent = toFaDigits("00");
    elSecs.textContent = toFaDigits("00");
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  elDays.textContent = toFaDigits(pad(days));
  elHours.textContent = toFaDigits(pad(hours));
  elMins.textContent = toFaDigits(pad(mins));
  elSecs.textContent = toFaDigits(pad(secs));
}

updateCountdown();
setInterval(updateCountdown, 1000);
