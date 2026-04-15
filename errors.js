//Syntax error..
//reference error..
//type error..

//Try and catch are used to handle errors gracefully without crashing the program
try {
    // Code that might fail goes here
    let result = 10 / 0;
    console.log(result);
    undefinedFunction(); // This will cause an error!
    console.log("This line will NOT run.");
} catch (error) {
    // This runs ONLY if something goes wrong
    console.log("An error occurred: " + error.message);
}

console.log("The program continues here.");
console.log("------------");


try {
    let user = null;
    console.log(user.name); // Cannot read property of null
} catch (error) {
    console.log(error.name);    // "TypeError"
    console.log(error.message); // Cannot read properties of null
    console.log(error.stack);   // Full details and line number
    console.log("_________")
}
 
//Finally block runs regardless of whether an error occurred or not
function loadUserData(userId) {
    console.log("Starting to load data...");
    try {
        userId = a;
        if (userId <= 0) {
            throw new Error("User ID must be greater than 0"); // Manually throwing an error if the user ID is invalid
        }
        console.log("Data loaded for user: " + userId);
    } catch (error) {
        console.log("Failed: " + error.message); 
    } finally {
        console.log("Loading complete. Closing connection."); // ALWAYS runs
    }
}
loadUserData();
