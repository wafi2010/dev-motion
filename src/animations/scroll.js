export function ifScroll(selector, options) {

     const el = document.querySelector(selector)

     window.addEventListener("scroll", () => {

          const rect = el.getBoundingClientRect()

          if (rect.top < window.innerHeight) {

               el.style.transform = `translateY(${options.y || 0}px)`
               el.style.opacity = options.opacity || 1
               el.style.transition = "all 1s"

          }

     })

}