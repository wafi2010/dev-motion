export function smoothScroll() {

     document.querySelectorAll("a[href^='#']").forEach(anchor => {

          anchor.addEventListener("click", (e) => {

               e.preventDefault()

               const target = document.querySelector(anchor.getAttribute("href"))

               target.scrollIntoView({
                    behavior: "smooth"
               })

          })

     })

}