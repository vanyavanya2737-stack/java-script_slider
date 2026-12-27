"use strict";

const projects = [
  {
    label: "Rostov-on-Don, Admiral",
    city: "Rostov-on-Don",
    property: "LCD admiral",
    area: "81 m2",
    duration: "3.5 months",
    cost: "Upon request",
    image: "assets/images/admiral.png",
    imageAlt: "Two dark armchairs beside a tall bay window"
  },
  {
    label: "Sochi Thieves",
    city: "Sochi",
    property: "Thieves",
    area: "105 m2",
    duration: "4 months",
    cost: "Upon request",
    image: "assets/images/sochi.png",
    imageAlt: "Dining table and blue chairs beside a textured TV wall"
  },
  {
    label: "Rostov-on-Don Patriotic",
    city: "Rostov-on-Don",
    property: "Patriotic",
    area: "93 m2",
    duration: "3 months",
    cost: "Upon request",
    image: "assets/images/patriotic.png",
    imageAlt: "Open-plan living room with white shelves and a low coffee table"
  }
];

function initProjectSlider(slider, slides) {
  const linksContainer = slider.querySelector(".project-slider__links");
  const dotsContainer = slider.querySelector(".project-slider__dots");
  const details = slider.querySelector(".project-slider__details");
  const fields = details.querySelectorAll("[data-field]");
  const photo = slider.querySelector(".project-slider__photo");
  const image = new Image(679, 482);
  const status = slider.querySelector(".project-slider__status");
  let activeIndex = 0;

  image.className = "project-slider__image";

  const controls = slides.map((slide, index) => {
    const link = document.createElement("a");
    link.className = "project-slider__link";
    link.href = `#${details.id}`;
    link.textContent = slide.label;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showSlide(index);
    });
    linksContainer.append(link);

    const dot = document.createElement("button");
    dot.className = "project-slider__dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show project ${index + 1}: ${slide.label}`);
    dot.addEventListener("click", () => showSlide(index));
    dotsContainer.append(dot);

    return { link, dot };
  });

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    const slide = slides[activeIndex];

    for (const field of fields) {
      field.textContent = slide[field.dataset.field];
    }

    image.src = slide.image;
    image.alt = slide.imageAlt;

    controls.forEach(({ link, dot }, controlIndex) => {
      const isActive = controlIndex === activeIndex;
      for (const control of [link, dot]) {
        control.classList.toggle("is-active", isActive);
        if (isActive) {
          control.setAttribute("aria-current", "true");
        } else {
          control.removeAttribute("aria-current");
        }
      }
    });

    status.textContent = `Project ${activeIndex + 1} of ${slides.length}: ${slide.label}`;
  }

  for (const arrow of slider.querySelectorAll("[data-step]")) {
    arrow.addEventListener("click", () => showSlide(activeIndex + Number(arrow.dataset.step)));
  }

  slider.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });

  showSlide(0);
  photo.append(image);

  // Load the other photos in the background so switching can display them immediately.
  for (const slide of slides.slice(1)) {
    const preload = new Image();
    preload.src = slide.image;
  }
}

initProjectSlider(document.querySelector(".project-slider"), projects);
