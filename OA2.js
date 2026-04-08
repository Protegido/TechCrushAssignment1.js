//SECTION A
// Question 1
const numbers = [2, 4, 6, 8, 10];
const multiple = numbers.forEach(function(number){
    console.log(number * 2);
});

// Question 2
const names = ["Esther", "John", "Ada", "Mike"];
const name = names.forEach(function(name){
    console.log("Hello " + name + "!")
});

//SECTION B
//Question 3
const numbers2 = [1, 2, 3, 4, 5];
const squared = numbers2.map(function(number){
    return number * number;
});
console.log(squared);

//Question 4
const prices = [100, 200, 300];
const discountPrices = prices.map(function(price){
    return price * 0.9; 
});
console.log(discountPrices);

//SECTION C
//Question 5
const numbers3 = [5, 12, 8, 20, 3];
const tenGreater = numbers3.filter(function(number){
    return number > 10;
});
console.log(tenGreater);

//Question 6
const age = [15, 22, 17, 30, 18];
const adults = age.filter(function(age){
    return age >= 18;
});
console.log(adults);

//Bonus Question
const numbers4 = [10, 15, 20, 25, 30];
const twentyGreater = numbers4.filter(function(number){
    return number > 20;

}); // get a new array of numbers greater than 20
const makeDouble = twentyGreater.map(function(number1){
    return number1 * 2;
}); // then double the new array

console.log(makeDouble); 
