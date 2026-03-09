export function particles(canvasId) {

     const canvas = document.getElementById(canvasId)
     const ctx = canvas.getContext("2d")

     canvas.width = window.innerWidth
     canvas.height = window.innerHeight

     const particles = []

     for (let i = 0; i < 120; i++) {

          particles.push({
               x: Math.random() * canvas.width,
               y: Math.random() * canvas.height,
               vx: (Math.random() - 0.5) * 1,
               vy: (Math.random() - 0.5) * 1,
               r: 2
          })

     }

     function animate() {

          ctx.clearRect(0, 0, canvas.width, canvas.height)

          particles.forEach(p => {

               p.x += p.vx
               p.y += p.vy

               ctx.beginPath()
               ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
               ctx.fill()

          })

          requestAnimationFrame(animate)

     }

     animate()

}