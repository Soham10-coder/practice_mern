function greet(name, callback) {
    console.log("Hello " + name);
    callback();                     // calling the callback function
}

function goodbye() {
    console.log("Goodbye!");
}

greet("Soham", goodbye);            // passing function as argument
