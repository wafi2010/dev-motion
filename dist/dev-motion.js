(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.DevMotion = factory());
})(this, (function () { 'use strict';

  function animate(element, options = {}) {

       const el = document.querySelector(element);

       const duration = options.duration || 1;

       const transform = `
    translateX(${options.x || 0}px)
    translateY(${options.y || 0}px)
    scale(${options.scale || 1})
    rotate(${options.rotate || 0}deg)
  `;

       el.style.transition = `all ${duration}s ease`;
       el.style.transform = transform;

       if (options.opacity !== undefined) {
            el.style.opacity = options.opacity;
       }

  }

  class Timeline {

       constructor() {
            this.queue = [];
       }

       to(selector, options) {

            this.queue.push({
                 selector,
                 options
            });

            return this
       }

       play() {

            let delay = 0;

            this.queue.forEach(anim => {

                 setTimeout(() => {

                      const el = document.querySelector(anim.selector);

                      const { x = 0, y = 0, scale = 1, rotate = 0, duration = 1 } = anim.options;

                      el.style.transition = `all ${duration}s ease`;
                      el.style.transform =
                           `translate(${x}px,${y}px) scale(${scale}) rotate(${rotate}deg)`;

                 }, delay);

                 delay += (anim.options.duration || 1) * 1000;

            });

       }

  }

  function text(selector, options = {}) {

       const el = document.querySelector(selector);
       const text = el.textContent;

       el.innerHTML = "";

       const letters = text.split("");

       letters.forEach((letter, i) => {

            const span = document.createElement("span");
            span.textContent = letter;
            span.style.opacity = "0";
            span.style.display = "inline-block";

            el.appendChild(span);

            setTimeout(() => {

                 span.style.transition = "all 0.4s ease";
                 span.style.opacity = "1";
                 span.style.transform = "translateY(0px)";

            }, i * (options.speed || 80));

       });

  }

  function ifHover(selector, options) {

       const el = document.querySelector(selector);

       el.addEventListener("mouseenter", () => {

            el.style.transform = `scale(${options.scale || 1.1}) rotate(${options.rotate || 0}deg)`;
            el.style.transition = `all ${options.duration || 0.3}s`;

       });

       el.addEventListener("mouseleave", () => {
            el.style.transform = "scale(1) rotate(0deg)";
       });

  }

  function ifDrag(selector) {

       const el = document.querySelector(selector);

       let isDragging = false;

       el.addEventListener("mousedown", () => {
            isDragging = true;
       });

       window.addEventListener("mouseup", () => {
            isDragging = false;
       });

       window.addEventListener("mousemove", (e) => {

            if (isDragging) {
                 el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            }

       });

  }

  function stagger(selector, options = {}) {

       const elements = document.querySelectorAll(selector);

       const delay = options.delay || 0.2;

       elements.forEach((el, i) => {

            setTimeout(() => {

                 el.style.transition = "all 0.6s ease";
                 el.style.transform = `translateY(${options.y || 0}px)`;
                 el.style.opacity = options.opacity || 1;

            }, i * delay * 1000);

       });

  }

  function particles(canvasId) {

       const canvas = document.getElementById(canvasId);
       const ctx = canvas.getContext("2d");

       canvas.width = window.innerWidth;
       canvas.height = window.innerHeight;

       const particles = [];

       for (let i = 0; i < 120; i++) {

            particles.push({
                 x: Math.random() * canvas.width,
                 y: Math.random() * canvas.height,
                 vx: (Math.random() - 0.5) * 1,
                 vy: (Math.random() - 0.5) * 1,
                 r: 2
            });

       }

       function animate() {

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {

                 p.x += p.vx;
                 p.y += p.vy;

                 ctx.beginPath();
                 ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                 ctx.fill();

            });

            requestAnimationFrame(animate);

       }

       animate();

  }

  function scrollTrigger(selector, options = {}) {

       const el = document.querySelector(selector);

       const start = options.start || 0.8;
       const end = options.end || 0.2;

       function checkScroll() {

            const rect = el.getBoundingClientRect();
            const viewHeight = window.innerHeight;

            if (rect.top < viewHeight * start && rect.bottom > viewHeight * end) {

                 el.style.transition = `all ${options.duration || 1}s ease`;

                 el.style.transform =
                      `translateY(${options.y || 0}px)
         scale(${options.scale || 1})
         rotate(${options.rotate || 0}deg)`;

                 if (options.opacity !== undefined) {
                      el.style.opacity = options.opacity;
                 }

            }

       }

       window.addEventListener("scroll", checkScroll);

  }

  function parallax(selector, options = {}) {

       const el = document.querySelector(selector);

       const speed = options.speed || 0.5;

       window.addEventListener("scroll", () => {

            const scrollY = window.scrollY;

            el.style.transform = `translateY(${scrollY * speed}px)`;

       });

  }

  function smoothScroll() {

       document.querySelectorAll("a[href^='#']").forEach(anchor => {

            anchor.addEventListener("click", (e) => {

                 e.preventDefault();

                 const target = document.querySelector(anchor.getAttribute("href"));

                 target.scrollIntoView({
                      behavior: "smooth"
                 });

            });

       });

  }

  function webglParticles(canvasId) {

       const canvas = document.getElementById(canvasId);
       const gl = canvas.getContext("webgl");

       if (!gl) {
            console.error("WebGL not supported");
            return
       }

       const particles = new Float32Array(300);

       for (let i = 0; i < particles.length; i++) {
            particles[i] = Math.random() * 2 - 1;
       }

       const buffer = gl.createBuffer();

       gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
       gl.bufferData(gl.ARRAY_BUFFER, particles, gl.STATIC_DRAW);

       gl.clearColor(0, 0, 0, 1);
       gl.clear(gl.COLOR_BUFFER_BIT);

  }

  function aiAnimate(selector, prompt) {

       const el = document.querySelector(selector);

       if (prompt.includes("fade")) {

            el.style.opacity = 0;

            setTimeout(() => {
                 el.style.transition = "opacity 1s";
                 el.style.opacity = 1;
            }, 100);

       }

       if (prompt.includes("slide")) {

            el.style.transform = "translateX(-100px)";

            setTimeout(() => {
                 el.style.transition = "transform 1s";
                 el.style.transform = "translateX(0)";
            }, 100);

       }

  }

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
  };

  return DevMotion;

}));
