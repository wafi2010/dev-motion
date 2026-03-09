export function ifDrag(selector) {

     const el = document.querySelector(selector)

     let isDragging = false

     el.addEventListener("mousedown", () => {
          isDragging = true
     })

     window.addEventListener("mouseup", () => {
          isDragging = false
     })

     window.addEventListener("mousemove", (e) => {

          if (isDragging) {
               el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
          }

     })

}