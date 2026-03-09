export function scrollTrigger(selector, options = {}) {

     const el = document.querySelector(selector)

     const start = options.start || 0.8
     const end = options.end || 0.2

     function checkScroll() {

          const rect = el.getBoundingClientRect()
          const viewHeight = window.innerHeight

          if (rect.top < viewHeight * start && rect.bottom > viewHeight * end) {

               el.style.transition = `all ${options.duration || 1}s ease`

               el.style.transform =
                    `translateY(${options.y || 0}px)
         scale(${options.scale || 1})
         rotate(${options.rotate || 0}deg)`

               if (options.opacity !== undefined) {
                    el.style.opacity = options.opacity
               }

          }

     }

     window.addEventListener("scroll", checkScroll)

}