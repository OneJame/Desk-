const website = document.querySelector("#website")
const bot = document.querySelector("#bot")
const shader = document.querySelector("#shader")
const keyboard = document.querySelector("#keyboard")
const stage = document.querySelector(".stage")

const webBtn = document.querySelector(".website-button")

dragElement(document.getElementById("magnifying-glass"));

function dragElement(elmnt) {
    var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    if (document.getElementById(elmnt.id + "header")) {
        document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
    }

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;

        var legalX = true;
        var legalY = true;

        if (elmnt.offsetTop - pos2 < -1 ||
            elmnt.offsetTop - pos2 > 300)
        {
            legalY = false
        } else {
            legalY = true
        }

        if (elmnt.offsetLeft - pos1 < -1 ||
            elmnt.offsetLeft - pos1 > 600)
        {
            legalX = false
        } else {
            legalX = true
        }

        if (legalY) {
            elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        }
        if (legalX) {
            elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
        }


        if (elmnt.offsetTop <= 60 && elmnt.offsetLeft <= 70) {
            website.classList.add("big")
            stage.classList.add("open-website")
        } else {
            website.classList.remove("big")
            stage.classList.remove("open-website")
        }

        if (elmnt.offsetTop >= 250 && elmnt.offsetLeft <= 90) {
            bot.classList.add("big")
            stage.classList.add("open-bot")
        } else {
            bot.classList.remove("big")
            stage.classList.remove("open-bot")
        }

        if (elmnt.offsetTop <= 70 && elmnt.offsetLeft >= 525) {
            shader.classList.add("big")
            stage.classList.add("open-shader")
        } else {
            shader.classList.remove("big")
            stage.classList.remove("open-shader")
        }

        if (elmnt.offsetTop <= 270 && elmnt.offsetTop >= 190 && elmnt.offsetLeft >= 540) {
            keyboard.classList.add("big")
            stage.classList.add("open-keyboard")
        } else {
            keyboard.classList.remove("big")
            stage.classList.remove("open-keyboard")
        }

        console.clear()
        console.log(elmnt.style.top)
        console.log(elmnt.style.left)
    }

    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

function redirect(site) {
    window.location.href = site;
}