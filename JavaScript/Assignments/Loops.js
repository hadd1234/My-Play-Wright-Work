
let Originalnumber=12345;

console.log(`Reverse number of ${Originalnumber} is: ${reverseNumber(Originalnumber)}`);


function reverseNumber(number)
{
    let reversed=0;
    let isNegative=false;
    if(number<0)
    {
        isNegative=true;
    }
    number=Math.abs(number);

    while(number!=0)
    {
        let digit= number % 10;
        reversed=reversed * 10 + digit;
        number = Math.floor(number/10);
    }

    if(isNegative)
    {
        reversed = -reversed;
    }

    return reversed;
}
