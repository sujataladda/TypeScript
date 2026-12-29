let num:Array<number>=[1,2,3,4,5,6]

num.push(8,9);

console.log("Array after push is: ",num)

num.pop()

console.log("Array after pop is: ",num)
num.shift()

console.log("Array after shift is: ",num)

num.unshift(10,20)

console.log("Array after unshift is: ",num)

let slicedarr:Array<number>=num.slice(3,5)
console.log("Array after slice is: ",slicedarr)

num.splice(1,0,50)
console.log("Array after splice is: ",num)

let num1=num.indexOf(50)
console.log("index of 50 is : ",num1)

let isavailable=num.includes(8)
console.log("is number included: ",isavailable)

