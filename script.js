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
    }

    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}