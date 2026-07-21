const display=document.getElementById("display");

function appendValue(value){

    if(value=="+" || value=="-"){

        display.value+=value;

    }
    else{

        display.value+=value;

    }

}

const display=document.getElementById("display");

function appendValue(value){

    if(
        value=="+" ||
        value=="-" ||
        value=="*" ||
        value=="/" ||
        value=="%"
    ){

        display.value+=value;

    }

    else{

        display.value+=value;

    }

}


const display=document.getElementById("display");

function appendValue(value){
    display.value+=value;
}

function clearDisplay(){
    display.value="";
}

function backspace(){
    display.value=display.value.slice(0,-1);
}

function calculate(){

    try{

        display.value=eval(display.value);

    }

    catch{

        display.value="Error";

    }

}
