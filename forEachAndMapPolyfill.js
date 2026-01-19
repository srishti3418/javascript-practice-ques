const arr = [1, 2, 3, 4, 5, 6];

// arr.forEach((e) => console.log(e));

function printElement (e) {
    console.log(e);
}

// if(!Array.prototype.forEach){
  Array.prototype.myForEach = function (callback) {
    console.log("did it get executed??");
    for(let index=0; index<this.length; index++){
        callback(this[index], index, this);
    }
  }  
// }

// if(Array.prototype.forEach) arr.forEach((e) => console.log(e));
arr.myForEach(printElement);

// arr.map((e) => console.log(e));

function printElement (e) {
    console.log(e);
}

Array.prototype.myMap = function (callback) {
    let newArr = [];
    for(let index=0; index<this.length; index++){
        newArr.push(callback(this[index]));
    }
    return newArr;
}

const newArr = arr.myMap(printElement);