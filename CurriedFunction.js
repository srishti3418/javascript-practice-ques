// Currying in JavaScript is a technique where a function that takes multiple arguments is 
// transformed into a sequence of functions, each taking a single argument. Instead of 
// supplying all arguments at once, you supply them one at a time. This way, each function 
// remembers the arguments that were passed to it, allowing you to progressively provide inputs.

function CurriedFunction (a) {
    return function (b) {
        if(b !== undefined)
            return CurriedFunction(a+b);
        return a;
    }
}

console.log(CurriedFunction(2)(3)(4)());
