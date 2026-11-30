// If Else condition check 

function conditioncheck(inputnum) {
    if (inputnum === 0) {
        console.log("The number is Zero");
    } 
    else if (inputnum > 0) {
        if (inputnum % 2 === 0) {
            console.log("Positive Even Number");
        } else {
            console.log("Positive Odd Number");
        }
    } 
    else {
        if (inputnum % 2 !== 0) {
            console.log("Negative Odd Number");
        } else {
            console.log("Negative Even Number");
        }
    }
}

conditioncheck(10);
conditioncheck(11);
conditioncheck(-10);
conditioncheck(-11);
conditioncheck(0);
