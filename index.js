let scoreHome = 0;
let scoreGuest = 0;
function homePlusOne() {
    scoreHome = scoreHome + 1
    document.getElementById("home").textContent = scoreHome
}
function homePlusTwo() {
    scoreHome = scoreHome + 2
    document.getElementById("home").textContent = scoreHome
}
function homePlusThree(){
    scoreHome = scoreHome + 3
    document.getElementById("home").textContent = scoreHome
}
// Guest score
function guestPlusOne() {
    scoreGuest = scoreGuest + 1
    document.getElementById("guest").textContent = scoreGuest
}
function guestPlusTwo() {
    scoreGuest = scoreGuest + 2
    document.getElementById("guest").textContent = scoreGuest
}
function guestPlusThree(){
    scoreGuest = scoreGuest + 3
    document.getElementById("guest").textContent = scoreGuest
}
function restart(){
    scoreHome = 0
    document.getElementById("home").textContent = scoreHome
    scoreGuest = 0
    document.getElementById("guest").textContent = scoreGuest
}