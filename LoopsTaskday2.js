function loops() {
    for (let i = 1; i <=10; i++) { //Print the odd numbers from 1 to 10
        if (i%2 == 0) {
            console.log("The value of i is:", i);
            continue; //skip the current iteration and move to the next iteration
            // break; //exit the loop completely
        }
    }
}

loops();