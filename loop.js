//for loop...for(start, condition, increment){code}

for (let i = 0; i < 10; i++) {
    console.log("The number is: " + i);
};

let fruits = ["apple", "banana", "orange", "grape", "kiwi", "mango", "pear", "peach", "plum", "strawberry"];
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

//while loop...while(condition){code}
while (fruits.length > 0) {
    let fruit = fruits.pop();
    console.log("Removed fruit: " + fruit);
}