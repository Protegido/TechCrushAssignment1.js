//Substring & Slice
const str = "Nigeria is awesome";
const country = str.substring(0, 7);
console.log(country);
const expresion = str.slice(-7);
console.log(expresion);
const middle = str.slice(8, 10);
console.log(middle);

//Split
const names = "John,Jane,Doe";
const nameArray = names.split(",");
console.log(nameArray);
const joinArray = nameArray.join(" ");
console.log(joinArray);

const path = "/user/home/docs";
const pathArray = path.split("/");
console.log(pathArray);
const findHome = pathArray.indexOf("home");
const showHome = pathArray.slice(2,3);
console.log(showHome); 

//Mix
const email = "user@example.com";
const username = email.split("@");
console.log(username[0]);
const check = email.endsWith(".com");
console.log(check);
const change = email.replace("@", "AT");
console.log(change);