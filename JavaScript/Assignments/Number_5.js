//Armstrong number
let num=153;
let temp = num;
let sum = 0;

let digits = num.toString.length;
while(temp>0)
{
    let digit = temp%10;
    sum += Math.pow(digit, digits);
    temp = Math.floor(temp/10);
}

if(sum==sum)
{
    console.log(`${num} is amstrong number`);
}
else
{
    console.log(`${num} is not amstrong number`);
}