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
