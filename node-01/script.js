// let i;
// let arr=process.argv;
// for(i=0;i<arr.length;i++)
// {
//     console.log(arr[i]);
// }

// console.log("hello world");




const fruits = require('./Fruits');

fruits.forEach(fruit => {
  console.log(`Name: ${fruit.name}, Color: ${fruit.color}`);
});