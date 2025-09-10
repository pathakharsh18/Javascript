// var arr=[10,20,30,40,51];
// arr.reduce((acc,item,ind,arr)=>{
//     console.log(acc);
//     return acc+ind;
// }
// )

var arr=[10,20,30,40,51];
arr.reduce((acc,item,ind,arr)=>{
    console.log(acc);
    return ind+1;
})

// call back fxn isme arr ke fxn ke size se ek kam chalega
// reduce me ek single value return karta hai
// acc me sabse pahli baar array ka pahla element aat hai
// acc pichale value ko store karta hai,acc return value ko store karta hai basically
// agar initial value diya hai to reduce arr ke size ke barabar tak ka return karega
// else size-1 tak ka array return karega


// var arr=[10,20,30,40,51];
// arr.reduce((acc,item,ind,arr)=>{
//     console.log(acc);
//     // return ind+1;
//     return acc+ind;
// },0)

// var arr=[21,22,23,24,25]
// arr.reduce((acc,item,ind,arr)=>{
//     console.log(acc);
//     return acc+10*ind;

// },0)
// yha se jo bhi value return ho rhi hai wo next iteration ke acc me jayega...