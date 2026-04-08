//for each
let codes = ["C#", "Java", "python", "Ruby", "C++", "JavaScript"];
codes.forEach(function(code)
{
    console.log("I want to learn " + code)
})

//map... for each that return a list
let scores = [90, 80, 70, 60, 50];
let newScore = scores.map(score => score + 5); //arrow method.. good for single line function


let new_score = scores.map(function(n_score){ 
    return n_score + 5
}); //name method


console.log(newScore)
console.log(new_score)

//filter... for each that return a list based on a condition
let numbers = [14, 42, 63, 42, 65, 96, 27, 78, 49, 80, 70];
let firstClass = numbers.filter(function(number){
    return number >= 70
});
console.log(numbers);
console.log(firstClass);

//find
let ages = [15, 22, 17, 30, 18];
let adult = ages.find(function(age){
    return age >= 18;
});
console.log(adult);
// find returns the first element that satisfies the condition, while filter returns all 
// elements that satisfy the condition. In this case, find will return 22, while filter 
// will return [22, 30, 18]


//reduce... add everything in an array to a single value
let cartPrices = [100, 200, 300];
let totalPrice = cartPrices.reduce(function(accumulator, price) //total is the accumulator that holds the running total,
//  and price is the current element being processed in the array
{
    return accumulator + price;
}, 0);// 0 is the initial value of total
console.log(totalPrice);// returns 600


let totalPrice2 = cartPrices.reduce((accumulator, price) => accumulator + price, 20); //with vat of 20 naira
console.log(totalPrice2);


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


let topStudents = students.filter(function(s) {
    return s.score > 70;
});
console.log(topStudents); 
console.log("----------")