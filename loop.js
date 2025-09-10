var arr=[3,4,6,8,"qwer",[3,4],
{
    name:'hb',
    age:20,
}
]
// for(var i=0;i<arr.length;i++){
//     console.log(arr[i])
// }
for(var i of arr){
    console.log(i)
}

// for of loop ye array pe hi lagta hai,app arr pe for in loop bhi lga sakte ho but wo sirf
// index return karega

var arr1=[1,5,4,7,8,9]
for(var i of arr1){
    console.log(i)
}
var obj={
    hb:[1,4,3]
}
for(var i in obj){
    console.log(obj[i])
}
