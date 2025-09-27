//palindrom
let str = "Level";
let i =0;
let j = str.length-1;
let isPalindrom = true;
while(i<j)
{
    if(str.charAt(i).toUpperCase!=str.charAt(j).toUpperCase)
    {
        isPalindrom=false;
        break;
    }
    i++
    j--
}
if(isPalindrom)
{
    console.log(`${str} is Palindrom`);
}
else
{
    console.log(`${str} is not Palindrom`);
}