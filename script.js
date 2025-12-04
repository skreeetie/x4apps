let swiper;
let init = false;
const initSwiper = () => {
  if (window.innerWidth < 1440) {
    if (!init) {
      swiper = new Swiper(".swiper", {
        pagination: {
          el: ".swiper-pagination",
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
          addIcons: false,
        },
        spaceBetween: 8,
        slidesPerView: "auto",
      });
      init = true;
    }
  } else if (init) {
    swiper.destroy();
    init = false;
  }
};
initSwiper();
window.addEventListener("resize", initSwiper);
const container = document.querySelector(".container-image");
const buttonSlides = document.querySelectorAll(".container-image__button");
const modalButton = document.querySelector(".nav-menu__button");
const burgerIcon = modalButton.firstElementChild;
const modal = document.querySelector(".modal");
const navMenu = document.querySelector(".nav-menu");
const modalWrapper = document.querySelector(".modal-wrapper");
let modalOpen = false;
modalButton.addEventListener("click", () => {
  if (!modalOpen) {
    burgerIcon.src = "./assets/close.svg";
    modal.classList.remove("--hidden");
    navMenu.classList.add("--fixed");
    modalWrapper.classList.remove("--hidden");
    modalOpen = true;
  } else {
    burgerIcon.src = "./assets/burger.svg";
    modal.classList.add("--hidden");
    navMenu.classList.remove("--fixed");
    modalWrapper.classList.add("--hidden");
    modalOpen = false;
  }
});
if (init) swiper.on("activeIndexChange", () => {
  buttonSlides.forEach((button, index) => {
    if (index === swiper.activeIndex) {
      button.classList.add("container-image__button--active");
    } else {
      button.classList.remove("container-image__button--active");
    }
  });
});
container.addEventListener("click", (e) => {
  if ([...buttonSlides].includes(e.target)) {
    buttonSlides.forEach((button, index) => {
      if (button === e.target) swiper.slideTo(index, 300);
    });
  }
});
