export function text(selector, options = {}) {

     const el = document.querySelector(selector)
     const text = el.textContent

     el.innerHTML = ""

     const letters = text.split("")

     letters.forEach((letter, i) => {

          const span = document.createElement("span")
          span.textContent = letter
          span.style.opacity = "0"
          span.style.display = "inline-block"

          el.appendChild(span)

          setTimeout(() => {

               span.style.transition = "all 0.4s ease"
               span.style.opacity = "1"
               span.style.transform = "translateY(0px)"

          }, i * (options.speed || 80))

     })

}