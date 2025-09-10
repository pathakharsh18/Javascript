var arr=[10,20,30,40,51]
// var x=arr.filter((item,ind,arr)=>{
//     if(item%2==0){
//         return true
//     }
// }
// )

var x=arr.filter((item,ind,arr)=>{
    if(item%2==0){
        return true
    }
}
)
console.log(x)

var x=arr.filter((item,ind,arr)=>{
    if(item%2==0){
        return true
    }
})

// map apne andar call back fxn receive karta hai,call back fxn etni baari excute karwata hai 
// jitna arr ka length hota hai
// filter ek array return karta hai but isme size fix nhi hota hai wo 0 se leke length of array
// tak ka koi bhi array return kar sakta hai
// filter ke andar aap sirf boolean hi return karwate ho