// async functions always return promises
// Three states of promise: pending, resolve and reject
// There are two ways to handle async functions: using callback and Promises
// Promises are preferred over callback to avoid callback hell (when multiple async functions need to be handled)
// Two ways of handling promises: using (.then,.catch) and async, await
// aync, await is preferred because of its easy simplicity and readibility as it looks like synchronous

// callback function to handle simple function
const printValue = (name, callback) => {
    console.log(`Hello ${name}`);
    callback();
}

const afterPrint = () => {
   console.log(`Printing is done`);
}

printValue("Srishti", afterPrint);

//callback to handle async operation (setTimeout, fetch are async in nature)
const doSomething = (callback) => {
    console.log(`Print before using calling callback function`);
    setTimeout(() => {
        console.log(`Inside timeout`);
        callback();
    }, 2000);
    console.log("after setimeout");
}

const afterSomething = () => {
    console.log(`Printing inside afterSomething`);
}

doSomething(afterSomething);

//promise using .then
const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const success = true;
        if(success){
            resolve("Operation is successful!")
        }
        else{
            reject("Operation failed");
        }
    }, 1000);
})

const testSecondFunction = (res) => {
    return `${res}-First Result`
}
promise
    .then((result) => {
        console.log(`result-${result}`);
        return testSecondFunction(result);
    })
    .then((newResult) => {
        console.log(`newResult-${newResult}`);
    })
    .catch((error) => {
        console.log(`error-${error}`)
    })


//promise using aync await
const execPromise = async () => {
    console.log('Operation started...'); //this indicates pending state of promise
    try{
        const result = await promise;
        console.log(`result-${result}`)
        const newResult = testSecondFunction(result);
        console.log(`newResult-${newResult}`); //promise gets resolved
    }
    catch (error) {
        console.log(`error-${error}`); //promise gets rejected
    }
}

execPromise();

//fetch (network call) is also sync in nature (refer to other note for detail explanation)



