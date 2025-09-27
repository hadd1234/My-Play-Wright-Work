let year = 2001;
let isLeap = fn_isLeapYear(year);
if(isLeap)
{
    console.log(`${year} is leap year.`);
}
else
{
    console.log(`${year} is not leap year.`);
}

function fn_isLeapYear(year)
{
    if(year%400===0)
    {
        return true;
    }
    else if(year%100===0)
    {
        return false;
    }
    else if(year%4===0)
    {
        return true
    }
    else
    {
        return false;
    }        
    
}
