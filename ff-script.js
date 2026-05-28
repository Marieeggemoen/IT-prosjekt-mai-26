/* MOUSEOVER CARDS */
const gridCardEls = document.querySelectorAll(".grid-card")

for (const gridCardEl of gridCardEls) {

    const gridCardTextEl = gridCardEl.querySelector(".grid-card-text")

    gridCardEl.addEventListener("mouseover", function () {
        gridCardTextEl.classList.add("active")
    })

    gridCardEl.addEventListener("mouseleave", function () {
        gridCardTextEl.classList.remove("active")
    })

}

/* QUIZ */
const plusContainerEls = document.querySelectorAll(".plus-container")

for (const plusContainerEl of plusContainerEls) {


    plusContainerEl.addEventListener("click", function () {
        plusContainerEl.classList.toggle("active")

        const quizSpmEl = plusContainerEl.parentElement.parentElement

        const spmFasitEl = quizSpmEl.querySelector(".spm-fasit")

        spmFasitEl.classList.toggle("active")
    })
}

/* LYSPÆRE */
const lyspæreEl = document.querySelector(".lyspære")

function flytt() {
    const maxX = window.innerWidth - lyspæreEl.offsetWidth;
    const maxY = window.innerHeight - lyspæreEl.offsetHeight;

    const randomX = Math.floor(Math.random() * maxX)
    const randomY = Math.floor(Math.random() * maxY)

    lyspæreEl.style.right = randomX + "px"
    lyspæreEl.style.top = randomY + "px"
}

setInterval(flytt, 1000)