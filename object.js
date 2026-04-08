//object is dictionary in python

let students = [
  { name: "Amara",  score: 45 },
  { name: "Biodun", score: 72 },
  { name: "Cynthia",score: 90 },
];

// Find first student who scored above 70
let topStudent = students.find(s => s.score > 70);
console.log(topStudent); 
console.log("----------")
// { name: "Biodun", score: 72 }


let topStudents = students.filter(s => s.score > 70);
console.log(topStudents); 
console.log("----------")

let phone = {brand : "Infinix",
    model : "Hot 50i",
    price : 150000,
    chargeType : "Type C"
};
console.log(phone)
console.log("----------")
// add new property
phone.color = "Black"

//update an existing property
phone.price = 160000

//delete a property
delete phone.chargeType
console.log(phone)

//object destructuring is assigning a key to a variable

// SPREAD & REST
let profile = { name: "Ada", age: 22 };
//SPREAD
// Copy and add new properties
let updatedProfile = {
    ...profile,
    city: "Abuja"
};

console.log(updatedProfile);

//REST
const { hName, ...rest } = {
    hName: "Emeka",
    age: 25,
    city: "Lagos"
};

console.log(hName); // "Emeka"
console.log(rest);

//ITERATION
let student = { name: "Funmi", age: 20, course: "Backend Engineering" };

// 1. for...in: loops through each KEY
for (let key in student) {
    console.log(key + ": " + student[key]);
}

// 2. Object.keys(): returns an array of keys
console.log(Object.keys(student));  

// 3. Object.values(): returns an array of values
console.log(Object.values(student)); 

// 4. Object.entries(): returns [key, value] pairs
console.log(Object.entries(student));

// TRY

try {
    // Code that might fail goes here
    let result = 10 / 0;
    console.log("= " + result);
    undefinedFunction(); // This will cause an error!
    console.log("This line will NOT run.");
} catch (error) {
    // This runs ONLY if something goes wrong
    console.log("An error occurred: " + error.name);
    console.log("An error occurred: " + error.message);
    console.log("An error occurred: " + error.stack);
}

console.log("The program continues here.");
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  