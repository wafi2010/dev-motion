export class Timeline {

     constructor() {
          this.queue = []
     }

     to(selector, options) {

          this.queue.push({
               selector,
               options
          })

          return this
     }

     play() {

          let delay = 0

          this.queue.forEach(anim => {

               setTimeout(() => {

                    const el = document.querySelector(anim.selector)

                    const { x = 0, y = 0, scale = 1, rotate = 0, duration = 1 } = anim.options

                    el.style.transition = `all ${duration}s ease`
                    el.style.transform =
                         `translate(${x}px,${y}px) scale(${scale}) rotate(${rotate}deg)`

               }, delay)

               delay += (anim.options.duration || 1) * 1000

          })

     }

}