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


//reduce()  applies a function on every element and returns a single value
//array.reduce(function(accumulator,currentvalue, index,array){})

//eg  calculate the total of array numbers

//without reduce method

let numarr:number[]=[1,3,5,7,10]

let total=0;

for(let i=0;i<numarr.length;i++)
{
    total=total+numarr[i];
}

console.log("total of arrya numbsre is :", total)


console.log("***************using Reduce() method************")

let reducearray=numarr.reduce((total1,element)=>
    { return total1+element},0)/*here 0 is default value 
of total if we starting from 0 no need to give but if 
we want to assign value in that case we need to use it*/

console.log("array tgotal after applying reduce method is: ", reducearray)


//some() - checks if condition is satisfied
//returns true if at least one element passes the condition else false
//syntax  array.some(function(currentvalue, index, array()))

//return type is boolean


console.log("***********implementation of some()************")

let hasnegative=numarr.some((element)=>element<0)

console.log(hasnegative)

let haspositive=numarr.some((element)=>element>0)

console.log(haspositive)


//every() is opposite to some

console.log("************* implementation of some **************")

let allnumgreaterthan1=numarr.every((element)=>element>=1)
console.log(allnumgreaterthan1)