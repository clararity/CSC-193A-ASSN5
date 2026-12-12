
function onBiggerClick() {
    document.getElementById("textbox").style.fontSize = "4em";
}

function onFancyShmancy() {
    if(document.getElementById("fancy").checked) {
        document.getElementById("textbox").style.fontWeight = "bold";
    }
}

function onBoring() {
    if(document.getElementById("boring").checked) {
        document.getElementById("textbox").style.fontWeight = "normal";
    }
}