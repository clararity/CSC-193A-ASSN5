function onBiggerClick() {
    document.getElementById("textbox").style.fontSize = "4em";
}

function onFancyShmancy() {
    if(document.getElementById("fancy").checked) {
        document.getElementById("textbox").style.fontWeight = "bold";
        document.getElementById("textbox").style.color = "blue";
        document.getElementById("textbox").style.textDecoration = "underline";
    }
}

function onBoring() {
    if(document.getElementById("boring").checked) {
        document.getElementById("textbox").style.fontWeight = "normal";
    }
}
function onMoo() {
    const inputText = document.getElementById("textbox").value;
    var capitalInputText = inputText.toUpperCase();
    var sentences = capitalInputText.split(".")
    capitalInputText = sentences.join("-Moo.");
    document.getElementById("textbox").value = capitalInputText;

}