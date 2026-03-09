export function parallax(selector, options = {}) {

     const el = document.querySelector(selector)

     const speed = options.speed || 0.5

     window.addEventListener("scroll", () => {

          const scrollY = window.scrollY

          el.style.transform = `translateY(${scrollY * speed}px)`

     })

}