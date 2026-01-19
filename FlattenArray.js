let arr = [1, 2, [3, 4], [5], [[[7, 8, 9]]]];

const FlattenArray = (arr) => {
  let res= [];
  for(let i=0; i<arr.length; i++){
    if(!Array.isArray(arr[i]))
      res.push(arr[i]);
    else
      res = res.concat(FlattenArray(arr[i]));
  }
  return res;
}

console.log(FlattenArray(arr));


export default FlattenArray;


//using iterative approach

// const makeFlattener = () => {
//   let result = [];

//   const flatten = (arr) => {
//     for (let i = 0; i < arr.length; i++) {
//       if (Array.isArray(arr[i])) flatten(arr[i]);
//       else result.push(arr[i]);
//     }
//     return result;
//   };

//   return flatten;
// };

// const FlattenArray = makeFlattener();
// console.log(FlattenArray([1, 2, [3, 4], [[[7]]]]));
