/*

//Array is hetroginious
let myArray=[1,2,"welcome", true]
console.log (myArray)

//to add value in array push method. element will add at the end
let fruits=['Apple','Mango','Pinaple','Kiwi'];
console.log(fruits);
fruits.push('Orange');
console.log(fruits);

//remove last elementa and return string of removed element
console.log(fruits.pop);
console.log(fruits);

//remove first element 
console.log(fruits.shift);
console.log(fruits);

//Add element at biginning of array. function also retrun length
console.log(fruits);
console.log(fruits.length);
console.log(fruits.unshift('Banana'));
console.log(fruits);

//check whether particular element present in array or not. rturns boolean
console.log(fruits.includes("Banana"));
console.log(fruits.includes("Banana2"));

//get all element into string format. seprated by comma
console.log(fruits.join());
console.log(typeof(fruits.join()));
console.log(fruits.join('-'));

//get part of an array
console.log(fruits.slice(2,4));

//delete elements from an array also retrun which element is deleted.
console.log(myArray);
console.log(myArray.splice(2,1));
console.log(myArray);

//Add new items at particular postion in array
console.log(myArray);
console.log(myArray.splice(2,0,'Grapes', 'Berry'));
console.log(myArray);

//array in aray
//Add new items at particular postion in array
console.log(myArray);
console.log(myArray.splice(2,1,['Grapes', 'Berry']));
console.log(myArray[2][1]);

//conact array
let myArray1 = ["KK", "MM"];
let myArray2=myArray.concat(myArray1);
console.log(myArray);
console.log(myArray1);
console.log(myArray2);

//disintegrate array
console.log(myArray);
console.log(myArray.splice(2,1,...['Grapes', 'Berry']));
console.log(myArray);

//array in array and disintegrating array
let A = ['pune', 'mumbai'];
let B = ['Thane', 'Pimpri'];
let C = [A,B];
console.log(C);
let D = [...A,...B];
console.log(D);
console.log([].concat(A).concat(B));
//Adding new element
D.push(...C);
console.log(D);

//Iterate array
//For loop
for(i=0;i<D.length;i++)
{
    console.log(D[i]);
}

//For each loop
/*D.forEach((value)=>{
    console.log(value);
});

D.forEach((_value,_index,_D)=>{
    console.log(`value of ${_value} at index ${_index} and array is ${_D}`);
})


//map function retruns new array after performing some action on each element. You can user index and array parameters.
let MyCars = ['Wagnor', 'Nexon', 'Alto', 'Ritz', 'Exter'];

let UpperCaseMyCars= MyCars.map((value)=>{
    return value.toUpperCase();
})
console.log(MyCars);
console.log(UpperCaseMyCars);
*/

//Filter array on the basis of condition on each element and retrun new array. 
// value parameter is mandatory, we can specify index 
// and array parameter for further implementation as needed
let MynumberArray = [1,6,87, 33, 99, 12]
let FilteredArray = MynumberArray.filter((value,index,MynumberArray)=>{
   // return(value > 51 && value < 100);
   return MynumberArray[index] < 40
})
console.log(MynumberArray);
console.log(FilteredArray);

