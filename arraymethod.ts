let arr1:Array<String>=["John","smita","tanya","Abhira"];

for(let i in arr1)
{
    console.log(arr1[i]);
}
console.log("*****Another Method1 is****")
for(let value of arr1)
{
    console.log(value)
}

console.log("*****Another Method2 is****")

for(let i=0;i<arr1.length;i++)
{
    console.log(arr1[i]);
}

console.log("*****Array Methods is****")
let numbers:number[]=[1,2,3,4,5,6]
let fruits:Array<string>=["APPLE","BANANA","CHERRY","DRAGONFRUIT"]

console.log(numbers);
console.log(fruits)

console.log("*****Array's Push Method *****")
//push()- it will add element at end

numbers.push(7,8)
console.log("After push()", numbers)

//pop() will remove last element from array
numbers.pop()

console.log(numbers);

let lastdigit=numbers.pop()

console.log(numbers);
console.log(lastdigit);

//shift()- removes the first element from array

let removedfruit=fruits.shift();

console.log("removed first elemet is ",removedfruit )

console.log("modified array is " , fruits)

//unshift- can add single or multiple elements at the beggining of array

numbers.unshift(10,20)
console.log("Modified array is ", numbers)

fruits.unshift("KIWI","PEAR")
console.log("modified array is ", fruits)

let newarr= numbers.concat([20,30],[60])

console.log(newarr)