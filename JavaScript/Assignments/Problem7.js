//FizzBUzz
for(let i=1;i<=50;i++)
{
    if(i%3==0 && i%5==0)
    {
        console.log(`${i}..FizzBizz`);
    }
    else if(i%3==0)
    {
        console.log(`${i}..Fizz`);
    }
    else if(i%5==0)
    {
        console.log(`${i}..Bizz`);
    }
    else
    {
        console.log(`${i}..`);
    }
}