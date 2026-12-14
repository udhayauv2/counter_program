
let increaseButton = document.getElementById("increaseButton");
let resetButton = document.getElementById("resetButton");
let decreaseButton = document.getElementById("decreaseButton");
let counterLabel  = document.getElementById("counterLabel");
let count = 0;

increaseButton.onclick = function() {
    count++;
    document.getElementById("counterLabel").textContent = count;
};


resetButton.onclick = function(){
    count = 0;
    document.getElementById("counterLabel").textContent = count;
};

decreaseButton.onclick = function(){
    count--;
    document.getElementById("counterLabel").textContent = count;
};