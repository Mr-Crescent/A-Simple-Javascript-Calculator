//this function grabs the history-value which is waiting to be computed 
//with the new input
function getHistory(){
    return document.getElementById("history-value").innerText;
}

//this function takes the history and adds the results to the page.
function printHistory(num){
    document.getElementById("history-value").innerText = num;
}

//this function grabs input value.
function getOutput() {
    return document.getElementById("input-value").innerText;
}

//this fuction is the one printing the results out.
function printOutput(num) {
    if(num==""){
        document.getElementById("input-value").innerText = num;
    }
    else {
        document.getElementById("input-value").innerText = getFormattedNumber(num);
    }
}

//this fuction reads a number and gives comma at every 3rd digit
function getFormattedNumber(num){
    var n = Number(num)
    var value = n.toLocaleString("en")
    return value;
}

function reverseNumberFormat(num){
    return Number(num.replace(/,/g,''))
}

var operator = document.getElementsByClassName("operator");
for(var i = 0; i<operator.length;i++){
    operator[i].addEventListener('click', function(){
        if(this.id == "clear"){
            printHistory("")
            printOutput("")
        }
        else if(this.id == "backspace"){
            var output = reverseNumberFormat(getOutput()).toString();
            if(output){
                output = output.substr(0, output.length - 1);
                printOutput(output);
            }
        }
        else {
            var output = getOutput();
            var history = getHistory();
            if(output != ""){
                output=reverseNumberFormat(output)
                history = history + output;
                if(this.id == "="){
                    var result = eval(history);
                    printOutput(result);
                    printHistory("")
                }

                else {
                    history = history+this.id;
                    printHistory(history);
                    printOutput("")
                }
            }
        }
    })
}

var number = document.getElementsByClassName("number");
for(var j = 0; j<number.length;j++){
    number[j].addEventListener('click', function(){
        var output = reverseNumberFormat(getOutput());
        if(output != NaN){
            output = output+this.id;
            printOutput(output)
        }
    })
}

