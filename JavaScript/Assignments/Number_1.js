//Reverse Number

let inputNum = 25526;
console.log(`Reverse number of ${inputNum} is ${revnum(inputNum)}`);

function revnum(num)
{
    let reverseNo = 0;
    let isNegative = false;
    if(num<0)
    {
        isNegative=true;
    }
    num=Math.abs(num);
    while(num!=0)
    {
        let digi = num%10;
        reverseNo = reverseNo*10+digi;
        num=Math.floor(num/10);
    }
    if(isNegative)
    {
        reverseNo = -reverseNo;
    }
    return reverseNo;
}
