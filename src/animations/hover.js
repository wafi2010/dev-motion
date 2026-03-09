export function ifHover(selector, options) {

     const el = document.querySelector(selector)

     el.addEventListener("mouseenter", () => {

          el.style.transform = `scale(${options.scale || 1.1}) rotate(${options.rotate || 0}deg)`
          el.style.transition = `all ${options.duration || 0.3}s`

     })

     el.addEventListener("mouseleave", () => {
          el.style.transform = "scale(1) rotate(0deg)"
     })

}