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