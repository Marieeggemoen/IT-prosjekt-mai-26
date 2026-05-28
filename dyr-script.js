const lesMerBtnEl = document.querySelector(".lesMerBtn")
const lesMerTekstEl = document.querySelector(".lesMerTekst")

lesMerBtnEl.addEventListener("click", function () {
    lesMerTekstEl.classList.toggle("active")

    if (lesMerTekstEl.classList.contains("active")) {
        lesMerBtnEl.innerHTML = "les mindre"
    }
    else {
        lesMerBtnEl.innerHTML = "les mer"
    }
})

/* ------------------------------------------------------------------ */

const manetBildeEl = document.querySelector(".manet-bilde")
const manetBilde2El = document.querySelector(".manet-bilde-2")

manetBildeEl.addEventListener("mouseover", function(){
   manetBilde2El.classList.add("active")
   manetBildeEl.classList.add("active")
})

manetBildeEl.addEventListener("mouseleave", function(){
   manetBilde2El.classList.remove("active")
   manetBildeEl.classList.remove("active")
})



/* ------------------------------------------------------------------ */

const tilToppenEl = document.querySelector(".til-toppen")

window.addEventListener("scroll", function(){
    if (window.scrollY > 200){
        tilToppenEl.classList.add("vis")
    }
    else{
        tilToppenEl.classList.remove("vis")
    }
})

tilToppenEl.addEventListener("click", function(){
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
})