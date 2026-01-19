//call
function greet(city) {
  console.log(`Hello, my name is ${this.name} and I live in ${city}`);
}

const user = { name: "Srishti" };

greet.call(user, "Bangalore"); 
// 👉 Hello, my name is Srishti and I live in Bangalore

//apply
function greet(city, country) {
  console.log(`Hello, I am ${this.name} from ${city}, ${country}`);
}

const user2 = { name: "Srishti" };

greet.apply(user2, ["Bangalore", "India"]);
// 👉 Hello, I am Srishti from Bangalore, India


//bind
function greet(city) {
  console.log(`Hi, I'm ${this.name} from ${city}`);
}

const user3 = { name: "Srishti" };

const greetUser = greet.bind(user3, "Pune");

greetUser(); 
// 👉 Hi, I'm Srishti from Pune
