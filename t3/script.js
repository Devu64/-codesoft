let lastAnswer = "";

const display = document.getElementById("display");

function append(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteChar(){
    display.value = display.value.slice(0,-1);
}

function insertAns(){
    if(lastAnswer !== ""){
        display.value += lastAnswer;
    }
}

function calculate(){

    try{

        let result = eval(display.value);

        lastAnswer = result;

        display.value = result;

    }
    catch{

        display.value = "Error";
    }
}