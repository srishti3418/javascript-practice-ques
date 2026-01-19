function printValue(){
    console.log("Hello World");
}

function debounce(callback, delay){
   let timeoutId;
   return function(){
       if(timeoutId)
            clearTimeout(timeoutId);
       timeoutId = setTimeout(() => {
           callback();
       }, delay)
   }
}

function throttle(callback, tiemInt){
    let lastcall = 0;
    return function(){
        let now = Date.now();
        if(now-lastcall < tiemInt)
            return;
        lastcall = now;
        return callback();
    }
}

const debouncePrintValue = debounce(printValue, 1000);
debouncePrintValue();
debouncePrintValue();
debouncePrintValue();