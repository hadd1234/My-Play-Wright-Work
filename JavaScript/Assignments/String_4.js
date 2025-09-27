let str = "My Name is Harshad";
let arrStr = str.split(" ");
let longestword="";
for (let word of arrStr)
{
    if(word.length>longestword.length)
    {
        longestword = word;
    }
}
console.log(`Longest word in ${str} is ${longestword}`);