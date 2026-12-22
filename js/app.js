// Idioma: el CSS oculta los textos que no coinciden con <html lang>.
const root = document.documentElement;
const langButton = document.getElementById("lang");

function setLang(lang) {
  root.lang = lang;
  const other = lang === "es" ? "en" : "es";
  langButton.textContent = other === "en" ? "English" : "Español";
  langButton.lang = "";
  langButton.onclick = () => {
    setLang(other);
    try { localStorage.setItem("lang", other); } catch {}
  };
}

let saved = null;
try { saved = localStorage.getItem("lang"); } catch {}
setLang(saved === "en" ? "en" : "es");
langButton.hidden = false;

// El tag de la portada gira con el puntero y muestra sus ángulos.
const tag = document.getElementById("tag");
const yaw = document.getElementById("yaw");
const pitch = document.getElementById("pitch");
const degrees = (n) => `${Math.round(n)}°`.replace("-", "−");

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelector(".hero").addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const y = (e.clientX / innerWidth - 0.5) * 70;
    const x = (0.5 - e.clientY / innerHeight) * 40;
    tag.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`;
    yaw.textContent = degrees(y);
    pitch.textContent = degrees(x);
  });
}
