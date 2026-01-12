/* Parallax background */
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth) * 30;
  const y = (e.clientY / window.innerHeight) * 30;

  document.body.style.backgroundPosition = `${50 - x}% ${50 - y}%`;
});

/* Slider automático – Paulistão */
const trackPaulistao = document.querySelector(".slider-track");
const firstClonePaulistao = trackPaulistao.children[0].cloneNode(true);
trackPaulistao.appendChild(firstClonePaulistao);

let indexPaulistao = 0;
const totalPaulistao = trackPaulistao.children.length;

setInterval(() => {
  indexPaulistao++;
  trackPaulistao.style.transition = "transform 0.6s ease";
  trackPaulistao.style.transform = `translateX(-${indexPaulistao * 100}%)`;

  if (indexPaulistao === totalPaulistao - 1) {
    setTimeout(() => {
      trackPaulistao.style.transition = "none";
      indexPaulistao = 0;
      trackPaulistao.style.transform = "translateX(0)";
    }, 600);
  }
}, 3500);

/* Slider automático – Copa do Brasil */
const trackCdb = document.querySelector(".slider-track-cdb");
const firstCloneCdb = trackCdb.children[0].cloneNode(true);
trackCdb.appendChild(firstCloneCdb);

let indexCdb = 0;
const totalCdb = trackCdb.children.length;

setInterval(() => {
  indexCdb++;
  trackCdb.style.transition = "transform 0.6s ease";
  trackCdb.style.transform = `translateX(-${indexCdb * 100}%)`;

  if (indexCdb === totalCdb - 1) {
    setTimeout(() => {
      trackCdb.style.transition = "none";
      indexCdb = 0;
      trackCdb.style.transform = "translateX(0)";
    }, 600);
  }
}, 5200);

/* Slider manual – Elenco */
const trackElenco = document.querySelector(".elenco-track");
const players = document.querySelectorAll(".player-card");
const btnPrev = document.querySelector(".elenco-btn.prev");
const btnNext = document.querySelector(".elenco-btn.next");

let indexElenco = 0;

const updateElenco = () => {
  trackElenco.style.transform = `translateX(-${indexElenco * 320}px)`;
};

btnNext.addEventListener("click", () => {
  if (indexElenco < players.length - 1) {
    indexElenco++;
    updateElenco();
  }
});

btnPrev.addEventListener("click", () => {
  if (indexElenco > 0) {
    indexElenco--;
    updateElenco();
  }
});

/* Copyright */
document.getElementById("year").textContent = new Date().getFullYear();
