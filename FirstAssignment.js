//Online Bookstore Order

let customerName = "Ojo Ayodeji";
let customerAge = 23;
let bookTitle = "JavaScript fundamentals";
let bookPrice = 3500;
let quantity = 2;
let isStudent = true;
let totalPrice = bookPrice * quantity;

let isAdult = customerAge >= 18;
let buyingManyBooks = quantity > 3;
let isBookFiveThousand = bookPrice === 5000;

const customerOrder = {
   customerName: "Ojo Ayodeji",
   bookTitle: "JavaScript fundamentals",
   quantity: 2,
   totalPrice: 7000
};

console.log("Customer Name: " + customerName);
console.log("Book Title: " + bookTitle);
console.log("Total Price: ", totalPrice);
console.log("Is Customer an Adult? " + isAdult);
console.log("Buying More Than 3 Books? " + buyingManyBooks);
console.log("Is Book Price 5000? " + isBookFiveThousand);

