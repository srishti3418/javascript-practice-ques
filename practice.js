const sentence = "My name is Srishti";

const arr = sentence.split(" ").reverse();
for(let i=0; i<arr.length; i++){
    arr[i] = arr[i].split("").reverse().join("");
}

console.log(arr.join(" "));