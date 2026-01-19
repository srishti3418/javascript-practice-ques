const arr = [1, 2, 3, 4, 5];

//Fiter

// const res = arr.filter((e) => e > 2);
// console.log(res);

Array.prototype.myfilter = function (cb) {
    let res = [];
    for(let index = 0; index < this.length; index++){
        if(cb(this[index])) res.push(this[index]);
    }
    return res;
}

const newArr = arr.myfilter((e) => e>2);
console.log("newArr", newArr);


//Reduce
// const res = arr.reduce((acc, currentValue) => {
//     return acc+currentValue;
// }, 0);

Array.prototype.myReduce = function (cb, initialValue) {
  let acc;
  let startIndex = 0;

  // If no initialValue provided
  if (initialValue === undefined) {
    if (this.length === 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    acc = this[0];
    startIndex = 1;
  } else {
    acc = initialValue;
  }

  for (let i = startIndex; i < this.length; i++) {
    acc = cb(acc, this[i], i, this);
  }

  return acc;
};


const res = arr.myReduce((acc, curr) => {
    return acc+curr
}, 0);

console.log(res)