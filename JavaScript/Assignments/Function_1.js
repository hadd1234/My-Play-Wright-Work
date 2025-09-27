const maxNo = maxNumner(10,16,20);
console.log(`Max number is ${maxNo}`);

function maxNumner(a,b,c)
{
    if(a>b && a>c)
    {
        return a;
    }
    else if(b>a && b>c)
    {
        return b;
    }
    else
    {
        return c;
    }
}