export function svgDraw(selector) {

     const path = document.querySelector(selector)

     const length = path.getTotalLength()

     path.style.strokeDasharray = length
     path.style.strokeDashoffset = length

     setTimeout(() => {

          path.style.transition = "stroke-dashoffset 2s ease"
          path.style.strokeDashoffset = 0

     }, 100)

}