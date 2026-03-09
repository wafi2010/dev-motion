export function animate(element, options = {}) {

     const el = document.querySelector(element)

     const duration = options.duration || 1

     const transform = `
    translateX(${options.x || 0}px)
    translateY(${options.y || 0}px)
    scale(${options.scale || 1})
    rotate(${options.rotate || 0}deg)
  `

     el.style.transition = `all ${duration}s ease`
     el.style.transform = transform

     if (options.opacity !== undefined) {
          el.style.opacity = options.opacity
     }

}