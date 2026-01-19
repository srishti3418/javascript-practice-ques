// Sample user object with nested properties 🧑‍💻
let user = {
  name: 'John', // User's name 👤
  address: {
    country: 'India', // User's country 🇮🇳
    state: 'India', // User's state 🏞
    education: {
      school: 'APS', // User's school 🏫
      year: 2021 // Year of education 📅
    }
  }
};

// Function to flatten a nested object into a single key-value pair 🔑
function flattenObject(obj = {}, parentKey = '') {
  // Using reduce to iterate over the object keys 📍
  return Object.keys(obj).reduce((acc, key) => {
    // Create a new key by combining parentKey with the current key 📌
    const newKey = parentKey ? `${parentKey}.${key}` : key;

    // If the value is a non-null object, recurse 🔄
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      // Recursively flatten the nested object 🌀
      Object.assign(acc, flattenObject(obj[key], newKey));
    } else {
      // If it's a simple value, add it to the accumulator 📥
      acc[newKey] = obj[key];
    }

    // Return the accumulator after each iteration 📈
    return acc;
  }, {}); // Start with an empty accumulator 🧳
}

// Usage: Flatten the nested 'user' object and pass 'user' as the parent key 📜
console.log(flattenObject(user, 'user'));
