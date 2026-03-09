export function webglParticles(canvasId) {

     const canvas = document.getElementById(canvasId)
     const gl = canvas.getContext("webgl")

     if (!gl) {
          console.error("WebGL not supported")
          return
     }

     const particles = new Float32Array(300)

     for (let i = 0; i < particles.length; i++) {
          particles[i] = Math.random() * 2 - 1
     }

     const buffer = gl.createBuffer()

     gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
     gl.bufferData(gl.ARRAY_BUFFER, particles, gl.STATIC_DRAW)

     gl.clearColor(0, 0, 0, 1)
     gl.clear(gl.COLOR_BUFFER_BIT)

}