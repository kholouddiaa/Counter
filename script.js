let counter = 0;
let incBtn = document.getElementById("increase");
let decBtn = document.getElementById("decrease");
let resetBtn = document.getElementById("reset");
let counterDisplay = document.getElementById("counter");
function incBtnClick() {
    {
        if (incBtn)

            counter++;
        counterDisplay.innerText = counter;
    }


}
function decBtnClick() {
    if (counter > 0) {
        if (decBtn) {
            counter--;
            counterDisplay.innerText = counter;
        }
    }
    else {
        alert("Counter cannot be less than zero");
    }
}

function resetBtnClick() {
    counter = 0;
    counterDisplay.innerText = counter;
}

incBtn.addEventListener("click", incBtnClick);
decBtn.addEventListener("click", decBtnClick);
resetBtn.addEventListener("click", resetBtnClick);