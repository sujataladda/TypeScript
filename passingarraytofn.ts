let arrnum:Array<number>=[10,20,30,40,50]

function search(ele:number,arrnum:number[]):boolean
{
    for(let i=0;i<arrnum.length;i++)
    {
        if(arrnum[i]===ele)
        {
            return true
        }

    }
    return false
}

console.log(search(30,arrnum))
console.log(search(10,arrnum))
console.log(search(20,arrnum))
console.log(search(300,arrnum))