//Object in javascript is collection of key value pair, you can refer that in your test.
//you are collecting data after every step
//in javascript once you create a object, you cannot create another instance of it. object is concreate instance. 
//we can change values in object.

let person={
    name: "Harshad",
    age: 40,
    course: "javaScript",
    isStudent: true
}
console.log(person.age);
console.log(person['name']);
console.log(person);
person.name = 'Charu';
console.log(person);
person['course']='PlayWright';

//deleting property is allowed
console.log(person);
delete person.age;
console.log(person);
delete person['isStudent'];
console.log(person);

//Object inside the object
let Car = {
    brand: 'Hundai',
    car: 'Exter',
    Owner:{
        name: 'Harshad',
        age: 44
    }
}
console.log(Car);
console.log(Car.Owner.name);
console.log(Car['Owner']['age']);

//function inside object
let Car2 = {
    brand: 'Hundai',
    car: 'Exter',
    Owner:{
        name: 'Harshad',
        age: 44
    },
    display: function(){
        console.log("I am inside the Car2 object function.");
    }
}

Car2.display();
