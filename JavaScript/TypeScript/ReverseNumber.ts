let OriginalNum:number;
OriginalNum=-12345;

console.log(`Reverse number of ${OriginalNum} is ${reverseNum(OriginalNum)}`);

function reverseNum(Num:number):number
{
    let reversedNum:number=0;
    let isNegative:boolean=false;
    if(Num<0)
    {
        isNegative=true;
    }
    Num=Math.abs(Num);
    while(Num!=0)
    {
        let digit:number=Num%10;
        reversedNum=reversedNum*10+digit;
        Num=Math.floor(Num/10);
    }
    if(isNegative)
    {
        reversedNum= -reversedNum;
    }

    return reversedNum;
}