let msg = "Hello, WORLD!  ";

first = msg.trim();
start = msg.startsWith("Hello");
end = msg.endsWith("WORLD!");
lower = msg.toLowerCase();
find = msg.indexOf("WORLD");
change = msg.replace("WORLD", "Nigeria");
replaceAll = msg.replaceAll("L", "l");
get = msg.slice(3, 8);

console.log(first);
console.log(start);
console.log(end);
console.log(lower);
console.log(find);
console.log(change);
console.log(replaceAll);
console.log(get);