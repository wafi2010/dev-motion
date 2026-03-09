export function stagger(selector, options = {}) {

     const elements = document.querySelectorAll(selector)

     const delay = options.delay || 0.2

     elements.forEach((el, i) => {

          setTimeout(() => {

               el.style.transition = "all 0.6s ease"
               el.style.transform = `translateY(${options.y || 0}px)`
               el.style.opacity = options.opacity || 1

          }, i * delay * 1000)

     })

}