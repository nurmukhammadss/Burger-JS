let elBurger = document.getElementById("burger")
let elConent = document.getElementById("content")
let elClosed = document.getElementById("closed")
elBurger.addEventListener("click", () => {
    elConent.style.display = "block"
    elBurger.style.display = "block"
    elClosed.style.display = "none"
})