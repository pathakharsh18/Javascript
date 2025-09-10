let arr= [
    {FirstName:'HP',LastName:'P',age:20},
    {FirstName:'HB',LastName:'A',age:21},
    {FirstName:'HS',LastName:'T',age:22},
    {FirstName:'HN',LastName:'H',age:23},
    {FirstName:'HM',LastName:'K',age:20},
]
// op {25:2,76:1,20:1}

let op=arr.reduce((acc,item)=>{
    if(acc[item.age]){
        acc[item.age]=acc[item.age]+1;
    }
    else{
        acc[item.age]=1;
    }
    return acc;
},{})
console.log(op)