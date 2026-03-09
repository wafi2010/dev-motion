export function aiAnimate(selector, prompt) {

     const el = document.querySelector(selector)

     if (prompt.includes("fade")) {

          el.style.opacity = 0

          setTimeout(() => {
               el.style.transition = "opacity 1s"
               el.style.opacity = 1
          }, 100)

     }

     if (prompt.includes("slide")) {

          el.style.transform = "translateX(-100px)"

          setTimeout(() => {
               el.style.transition = "transform 1s"
               el.style.transform = "translateX(0)"
          }, 100)

     }

}