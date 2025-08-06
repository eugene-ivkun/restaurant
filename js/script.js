document.addEventListener("DOMContentLoaded", function() {
  let bannerSlider = new Swiper(".banner__slider", {
    navigation: {
      nextEl: "#banner-slider-btn-next",
      prevEl: "#banner-slider-btn-prev"
    },
    spaceBetween: 20,
    autoHeight: true
    // autoplay: {
    //   delay: 2500,
    // }
  });
  let reactionSlider = new Swiper(".reaction-slider", {
    navigation: {
      nextEl: "#reaction-slider-btn-next",
      prevEl: "#reaction-slider-btn-prev"
    },
    spaceBetween: 20,
    autoHeight: true
    // autoplay: {
    //   delay: 2500,
    // }
  });
});

let header = document.querySelector(".header");

{
  let menuBtn = document.querySelectorAll(".menu-btn");
  let menuWrap = document.querySelector(".header__menu-wrap");

  for(btn of menuBtn) {
    btn.addEventListener("click", function(e) {
      menuWrap.classList.toggle("open");
      btn.classList.toggle("active");
    })
  }

  let windowWidth = window.innerWidth;
  window.addEventListener("resize", function() {
    let currentWindowWidth = window.innerWidth;
    if(currentWindowWidth !== windowWidth) {
      menuWrap.classList.remove("open");
      btn.classList.remove("active");
      windowWidth = currentWindowWidth
    }
  })

  // Убирает анимацию при ресайзе окна

  window.addEventListener("resize", function() {
    document.body.classList.add("no-transition");
    setTimeout(function() {
      document.body.classList.remove("no-transition");
    }, 500)
  })
}



let scrolledTop = window.pageYOffset;

function scrollHeaderHidden() {
  let menuWrap = document.querySelector(".header__menu-wrap");
  if(menuWrap.classList.contains("open")) return;
  if(window.pageYOffset > scrolledTop && window.pageYOffset > header.offsetHeight) {
    header.classList.add("header--hidden");
  }
  else {
    header.classList.remove("header--hidden")
  };
  scrolledTop = window.pageYOffset;
}

window.addEventListener("scroll", function() {
  scrollHeaderHidden();
});

$(".persone-item__info-rating").starRating({
  starSize: 17,
  readOnly: true,
  emptyColor: "transparent",
  strokeColor: "#FCD34D",
  strokeWidth: 20,
  activeColor: "#FCD34D",
  useGradient: false
});