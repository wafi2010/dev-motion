import { animate } from "./core/animate.js"
import { Timeline } from "./core/timeline.js"

import { text } from "./animations/text.js"
import { ifHover } from "./animations/hover.js"
import { ifDrag } from "./animations/drag.js"
import { stagger } from "./animations/stagger.js"
import { particles } from "./animations/particles.js"

import { scrollTrigger } from "./engines/scrollTrigger.js"
import { parallax } from "./engines/parallax.js"
import { smoothScroll } from "./engines/smoothScroll.js"
import { webglParticles } from "./engines/webglParticles.js"

import { aiAnimate } from "./ai/aiAnimate.js"

const DevMotion = {
     animate,
     Timeline,
     text,
     ifHover,
     ifDrag,
     stagger,
     particles,
     scrollTrigger,
     parallax,
     smoothScroll,
     webglParticles,
     aiAnimate
}

export default DevMotion