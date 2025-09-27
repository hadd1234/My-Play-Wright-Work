/*
In java script access modifier/retrun type is need not to be specified.
below ar 3 ways to write functions.
*/

let fnaddtion=function(a,b)
{
    return a+b;
}
console.log(fnaddtion(2,4));

function subtraction(a,b)
{
    return a-b;
}
console.log(subtraction(10,5));

//function inside the function
function fun1(fun2){
    fun2();
}

fun1(()=>{
    console.log("You are inside function1");
})

fun1((a=4, b=9)=>{
    console.log(a+b);
})

