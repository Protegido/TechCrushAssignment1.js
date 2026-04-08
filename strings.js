//method are inbuilt functions

let name = "Ayodeji";
console.log(name.length); 

let arr = ["apple", "banana", "orange"];
console.log(arr.length);

//toUpper and toLower
let name1 = "Ayodeji";
console.log(name1.toUpperCase());
console.log(name1.toLowerCase());

//trim method removes whitespace from both ends of a string
let name2 = "   Ayodeji   ";
console.log(name2.trim());

//tolocalestring method converts a string to a locale-specific string
let name3 = "Ayodeji";
console.log("Local string: " + name3.toLocaleString());

let fruit = ["banana", "orange", "grape", "kiwi", "mango", "pear", "peach", "plum", "strawberry"];  ;
console.log(fruit.indexOf("orange")); // returns 1

let sentence = "The quick brown fox jumps over the lazy dog";
console.log(sentence.includes("fox")); // returns true
console.log(sentence.includes("cat")); // returns false



let rough_email = "Ojomuadh9@gmail.com";
let email = rough_email.toLowerCase().trim();
console.log(email); 

let emailIndex = email.indexOf("@");
let emailInclude = email.includes("@");

console.log(emailIndex);
console.log(emailInclude);

// slice and substring...slice can use -ve index but substring cannot
// slice method...slice(start, end) end is not included
// substring method...substring(start, end) end is not included
let fullname = "Ojo Mu'adh";

console.log(fullname.slice(0,5))
console.log(fullname.slice(7))
console.log(fullname.substring(0,5))
console.log(fullname.substring(7))
console.log(fullname.slice(-5))
console.log(fullname.substring(-5)) // returns empty string

// replace method...replace(oldValue, newValue)
let text = "I like Cats. Cats are great!";
let newText = text.replace("Cats", "Horses");
console.log(newText); 
console.log(typeof(text))

//replaceAll method...replaceAll(oldValue, newValue)
let newText2 = text.replaceAll("Cats", "Horses");
console.log(newText2); 

//split method .. helps to split into arrays by a specified separator
const sentence1 = "Java python C++ JavaScript";
let newSentence = sentence1.split(" ");
console.log(newSentence);

let sentence2 = "C#, Java, python, Ruby, C++, JavaScript";
let newSentence2 = sentence2.split(",");
console.log(newSentence2);

let sentence3 = "Personally, I like programming, I like coding, I like learning new languages";
let newSentence3 = sentence3.split("I");
console.log(newSentence3); 
