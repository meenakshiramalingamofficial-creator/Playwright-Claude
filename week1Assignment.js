// 1. Declaration
function declaration() {
    var a = 10;
    let b = 20; 
    const c = 30; 
    
    console.log("DECLARATION:");
    console.log("Value of a is:", a);
    console.log("Value of b is:", b);
    console.log("Value of c is:", c);
}

// 2. Re-declaration
function redeclarationonvar() {
    var a = 10;
    var a = 20; // Allowed for var

    console.log("RE-DECLARATION:");
    console.log("Value of a after re-declaration:", a); // Output: 20

    let b = 20;
    // let b = 40; // SyntaxError: Re-declaration is not allowed for let
    console.log("Value of b (re-declaration not allowed for let):", b); // Output: 20
    
    const c = 30;
    // const c = 50; // SyntaxError: Re-declaration is not allowed for const
    console.log("Value of c (re-declaration not allowed for const):", c); // Output: 30
}

// 3. Re-assignment
function reassignment() {
    let b = 20; 
    b = 40; // Allowed for let
    console.log("RE-ASSIGNMENT:");
    console.log("Value of b after re-assignment:", b); // Output: 40

    const c = 50;
    // c = 50; // TypeError: Re-assignment is not allowed for const
    console.log("Value of c (re-assignment not allowed for const):", c); // Output: 30
}

// 4. Block Scope
function blockscope() {
    {
        var x = 1; 
        let y = 2; 
        const z = 3; 
    }
    console.log("BLOCK SCOPE:");
    console.log("Value of x outside block is:", x); // Output: 1 (var is accessible outside block)
    //console.log("Value of y is:", y); // ReferenceError: y is not accessible outside block
    //console.log("Value of z is:", z); // ReferenceError: z is not accessible outside block  
}

// 5. Hoisting
function hoisting() {
    console.log("HOISTING:");
    console.log("Value of hoisted a is:", a); // Output: undefined (var is hoisted)
    var a = 10; 
    
    //console.log("Value of b is:", b); // ReferenceError: Cannot access 'b' before initialization
    let b = 20;
    console.log("Value of b after initialization is:", b); // Output: 20
}

declaration();
redeclarationonvar();
reassignment();
blockscope(); 
hoisting();