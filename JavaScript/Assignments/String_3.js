let str = "Harshad";
let count=0;
for(let i=0;i<str.length;i++)
{
    if(str.charAt(i).toLowerCase()=='a'||str.charAt(i).toLowerCase()=='e'||str.charAt(i).toLowerCase()=='i'
    ||str.charAt(i).toLowerCase()=='o'||str.charAt(i).toLowerCase()=='u')
    {
        count++;
    }
}
console.log(`Count of vowels in ${str} is ${count}`);