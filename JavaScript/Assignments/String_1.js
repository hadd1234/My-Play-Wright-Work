//Reverse String
let str = "Harshad";
let i=str.length-1;
let revStr="";

for(let s of str)
{
    revStr += str.charAt(i);
    i--;
}
console.log(revStr);