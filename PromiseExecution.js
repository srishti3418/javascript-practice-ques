const functionArray = [
    () => new Promise((resolve) => setTimeout(() => resolve("First!"), 1000)),
    () => new Promise((resolve) => setTimeout(() => resolve("Second!"), 500)),
    () => new Promise((resolve) => setTimeout(() => resolve("Third!"), 5000))
];

// Promise.all helps in execution promises in parallel, if gets resolved either all promises are fulfilled or one of them fails
// const PromiseExecutionInParallel = async () => {
//     const results = await Promise.all(functionArray.map((fn => fn())));
//     console.log("results while running promises in parallel", results);
// }

// PromiseExecutionInParallel();

//Executing promises sequentially using async await
// const PromiseExecutionInSequence = async () => {
//     for(const fn of functionArray){
//         const result = await fn();
//         console.log("result", result);
//     }
// }

// PromiseExecutionInSequence();

//Executing it sequentially with recursion
// const PromiseExecutionInSequenceRecursive = async (index=0) => {
//     if(index >= functionArray.length) return;
//     const result = await functionArray[index]();
//     console.log(result);
//     return PromiseExecutionInSequenceRecursive(index+1);
// }

// PromiseExecutionInSequenceRecursive();

//Executing it sequentiallt using recursion without using async await
const PromiseExecutionInSequenceRecursive2 = (index=0) => {
    if(index >= functionArray.length) return;
    functionArray[index]()
        .then((result) => {
            console.log(result);
            return PromiseExecutionInSequenceRecursive2(index+1);
        })
}

PromiseExecutionInSequenceRecursive2();
