/* NAVBAR */
const burgerEl =document.querySelector(".burger")
const closeEl = document.querySelector(".close")
const navLinksEl = document.querySelector(".nav-links")

burgerEl.addEventListener("click", function(){
    burgerEl.classList.add("active")
    closeEl.classList.add("active")
    navLinksEl.classList.add("active")
})

closeEl.addEventListener("click", function(){
    burgerEl.classList.remove("active")
    closeEl.classList.remove("active")
    navLinksEl.classList.remove("active")
})

document.addEventListener("scroll", function () {
    burgerEl.classList.remove("active")
    closeEl.classList.remove("active")
    navLinksEl.classList.remove("active")
})

/* Hjemmeside */

const pilNedEl = document.querySelector(".pil-ned")
const sitatSectionEl = document.querySelector(".sitat-section")

if (pilNedEl){

    pilNedEl.addEventListener("click", function(){
        sitatSectionEl.scrollIntoView({behavior: "smooth"})
    })
}

/* Funfacts */

const cardBildeEl = document.querySelector(".card-bilde")
const cardTextEl = document.querySelector(".card-text")

cardBildeEl.addEventListener("click", function(){
    cardTextEl.classList.toggle("active")
})