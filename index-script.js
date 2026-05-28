/* PIL NED */

const pilNedEl = document.querySelector(".pil-ned")
const sitatSectionEl = document.querySelector(".sitat-section")

pilNedEl.addEventListener("click", function () {
    sitatSectionEl.scrollIntoView({ behavior: "smooth" })
})

