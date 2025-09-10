// js ke andar aap array me alag alag data type ke variable ko store kara sakte ho...

var arr=[11,12,14,"HB","HP"]
console.log(arr)
console.log(arr[2])
arr.push("Harsh")
console.log(arr)
arr.pop();
arr.pop()
console.log(arr)
arr.unshift("start")
console.log(arr)
arr.shift()
console.log(arr)
arr.splice(2,0,"mid")
console.log(arr)
// push and pop karne se last me add aur remove karne ke liye use hota hai
// array ke start me add karne ke liye unshift and remove karne ke liye shift ka use hota hai

arr.splice(1,2,"hb",11,12,13)
console.log(arr)
// splic me first element batata hai ki kaun se index se operation start hoga..
// second no ye batyte uss index ko include kar ke kitne elements delete honge...
// aage ke elements batate hai ki ki wo uss given index se add honge 

var arr1=[1,2,3,4]
var arr2=[5,6,7,8]
console.log(arr1.concat(arr2))
console.log(arr2.concat(arr1))

// slice is used for slicing the array ek part nikal kar ke dega last index is not included

console.log(arr2.slice(1,3))