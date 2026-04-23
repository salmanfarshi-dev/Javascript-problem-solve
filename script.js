// 1 . Create a variable called carName, assign the value Volvo to it.

 let carName = "volvo";

 // 2. On one single line, declare three variables with the following names and values: 

 let firstName = "John", LastName = "Doe", age = 35;

 // 3. Use the correct assignment operator that will result in x being 50 (same as x = x * y).

 let x =10,
     y=5;
     x *= y


// 4. Use comments to describe the correct data type of the following variables:

 let length = 16; // number data type
 let lastName = "Johnson"; // string data type 

 const x = {
   firstName: "John",  
   lastName: "Doe"
 };    // object data type  



 // 5. Execute the function named myFunction.

  function myFunction() {
  alert("Hello World!");
 }
 myFunction();


 // 6. Create an object called person with name = John, age = 50, Then, access the object to alert("John is 50").

 let person ={
    name: "John",
   age : 50
}
alert(person.name + " " + " is "  + " " + person.age)




 // 7. The <button> element should do something when someone clicks on it. Try to fix it!

 function myfun(){
alert("working") }



// 8. Alert the number of items in an array, using the correct Array property: 

 const cars = ["Volvo", "Jeep", "Mercedes"];

 alert(cars.length);

// 9. Change the first item of Brand to "Ford".

 const Brand = ["Volvo", "Jeep", "Mercedes"]; 
 Brand[0] = "Ford"
  alert(Brand)


// 10. Use the correct Math method to create a random number.

Math.random()

// 11. Use the correct Math method to return the largest number of 10 and 20.


Math.max(10,20,50,79,25)

// 12. Use the correct Math method to get the square root of 9.

Math.sqrt(9)

// 13. Choose the correct comparison operator to alert true, when x is greater than y. 

 x = 10;
 y = 5;

alert(x>y)


// 14. Choose the correct conditional (ternary) operator to alert "Too young" if age is less than 18, otherwise alert "Old enough".

let age = 20;

alert(age<18 ? "Too young" : "Old enough")

