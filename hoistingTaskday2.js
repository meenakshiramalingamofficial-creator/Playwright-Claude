//var, let, const 

function learnVarLetConst() {

    const num = 100; 

    if (true) {
        const num = 200; 
        console.log("Inside if block, value of num is:", num); // 200, this will override the value of global
    }
console.log("Outside if block, value of num is:", num); // 100, this will override the value of global
}

learnVarLetConst();


//usage of var, 
//global password 
//var password = "12345";

//if (user === admin){
//var password = "admin123"; // this will override the global password}

//usage of let, 
//global password
//let password = "12345";

//if (user === admin){
//let password = "admin123"; // this will not override the global password}

//usage of const, 
//global password
//const password = "12345";

//if (user === admin){
//const password = "admin123"; // this will not override the global password}

//const is a block scoped as well as function scoped
//const has the characteristics to hold data inside an if block 
//const above characteristic makes it reliable to be used in programming lang.


//let is a block scoped as well as function scoped
//let has the characteristics to hold data inside an if block 
//The above characteristic makes it reliable to be used in programming lang.


//var is not a block scoped it is only function scoped
//var does not have the characteristics to hold data inside an if block it tends to leak data outside 
//The above characteristic makes it unreliable to be used in programming lang.

/* Conclusion
1. var keyword in JS is function scoped but not block scoped.(if,for,...)
2. let keyword in JS is function scoped as well as block scoped.
3. const keyword in JS is function scoped as well as block scoped.


*/