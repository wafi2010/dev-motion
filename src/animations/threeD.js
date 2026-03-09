export function animate3D(selector, options = {}) {

     const el = document.querySelector(selector)

     const { x = 0, y = 0, z = 0, rotateX = 0, rotateY = 0, rotateZ = 0, scale = 1, duration = 1 } = options

     el.style.transition = `transform ${duration}s ease`

     el.style.transform = `
    translate3d(${x}px,${y}px,${z}px)
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
    rotateZ(${rotateZ}deg)
    scale(${scale})
  `

}