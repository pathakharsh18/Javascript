// map filter and reduce ye sab array pe hi lagega
var arr=[10,20,30,40,4,3,23]
// var cb=(){

// }
// arr.map(cb)

var x=arr.map((item,ind,arr)=>{
    return item+10*ind;
})
console.log(x);
// item-element,ind-index,arr is array
// map apne andar call back fxn receive karta hai,call back fxn etni baari excute karwata hai 
// jitna arr ka length hota hai
// map fxn ek same size ka arr return karta hai