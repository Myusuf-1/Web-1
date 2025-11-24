// Toggle class active

const navbarnav = document.querySelector
('.navbar-nav');

document.querySelector('#menumakanan').
onclick = () => {
    navbarnav.classList.toggle('active');
};

// Klik di luar sidebar menghilangkan sidebar

const menumakanan = document.querySelector
('#menumakanan');

document.addEventListener('click', function(e){
  if(!menumakanan.contains(e.target) && !navbarnav.contains(e.target)){
    navbarnav.classList.remove('active');
  }
});

if (!localStorage.getItem("cookieAccepted")) {
  document.getElementById("cookieAlert").style.display = "flex";
}

// tombol OK ditekan
document.getElementById("acceptCookie").addEventListener("click", function() {
  localStorage.setItem("cookieAccepted", "true");
  document.getElementById("cookieAlert").style.display = "none";
});

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger,);

  function splitTextPerLetter(element) {
  const nodes = Array.from(element.childNodes);
  element.innerHTML = "";

  const spans = [];

  nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      // pecah teks biasa jadi huruf (termasuk spasi)
      node.textContent.split("").forEach((char) => {
        const span = document.createElement("span");
        span.textContent = char;
         span.style.display = "inline"; // spasi tetap inline
        span.style.opacity = 0;
        element.appendChild(span);
        spans.push(span);
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      // kalau ada <span class="highlight">
      node.innerText.split("").forEach((char) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.display = "inline";
        span.style.opacity = 0;
        if (node.classList.contains("highlight")) {
          span.classList.add("highlight");
        }
        element.appendChild(span);
        spans.push(span);
      });
    }
  });

    return spans;
}

  
  // Animasi judul per huruf
  const titleSpans = splitTextPerLetter(document.querySelector(".hero-title"));
  gsap.to(titleSpans, {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: "power3.out",
    stagger: 0.05,
    scrollTrigger: {
      trigger: ".hero",
      start: "top 80%",
    }
  });

  const subtitleSpans = splitTextPerLetter(document.querySelector(".hero-subtitle"));
  gsap.to(subtitleSpans, {
    opacity: 1,
    y: 0,
    duration: 0.5,
    ease: "power2.out",
    stagger: 0.03,
    delay: 1.5,
    scrollTrigger: {
      trigger: ".hero-subtitle",
      start: "top 80%",
    }
  });
  gsap.from(".cta", {
    opacity: 0,
    scale: 0.5,
    duration: 0.1,
    delay: 3.3, // muncul setelah subjudul selesai (atur sesuai kebutuhan)
    ease: "elastic.out(1.7)",
    scrollTrigger: {
      trigger: ".cta",
      start: "top 90%",
    }
  });
  const button = document.querySelector(".cta");
  button.addEventListener("mouseenter", () => {
    gsap.to(button, {
      scale: 1.1,
      duration: 0.3,
      ease: "power2.out"
    });
  });
  button.addEventListener("mouseleave", () => {
    gsap.to(button, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out"
    });
  });
});
  

  