//Prime number
let num = 29;
let isPrime = true;

if(num<=1)
{
    isPrime=false;
}
else if(num%2===0)
{
    isPrime=false;
}
else if(num===2)
{
    isPrime=true;
}
else
{
    for(let i=3; i*i<=num; i+=2)
    {
        if(num%i==0)
        {
            isPrime=false;
            break;
        }
    }
}

if(isPrime)
{
    console.log(`${num} is Prime.`);
}
else
{
    console.log(`${num} is not Prime.`);
}
