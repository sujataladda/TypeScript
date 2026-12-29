//foreach(),map(),filter(),reduce()

let fruitname:string[]=["Apple", "Banana", "Chikoo", "Pear"]

//console.log(fruitname)

fruitname.forEach(function(index,element)
{
console.log(element, index)
})

//with arrow function

fruitname.forEach((index,element)=>{

    console.log(element,index)
}
)


let n1: number[]=[1,2,3,4,5,6]

let squarednum=n1.map(function(element){
    return element*element
})

console.log("sqaured numbers are: ", squarednum)
console.log("original array is :", n1)


//doubling the number using map function

let doublednum=n1.map((element)=> 2*element)

console.log("Doubled number after applying map method: ",doublednum)

//filter() method creates a new arry with all elements that pass/satisfy the function
// returns same or less element compared with original array

let filteredarray=n1.filter((num)=>num%2==0)

console.log("Even numbers after applying filter method: ",filteredarray)

//returna number which is gerater than 2


let filteredarr2=n1.filter((element)=>element%2!=0)
console.log("odd numbers after applying fileter: ",filteredarr2)
let greaternum=n1.filter((num)=>num>2)

console.log("status after applying filter method is: ",greaternum)