// key value pair hamesha key jo hota hai wo hamesha wo ek string hota hai
var obj={
    'name':'hb',
    age:45,
    city:'delhi'
}
console.log(obj)

// // for finding value
console.log(obj.age)

// for in loop hamesha obj pe lagta hai,and for in loop me iterate karte ho to hamesha key aata hai
for(var key in obj){
    console.log(key)
    console.log(obj[key])
}

// ek string ke anadar variable ko kaise use kare usse string literals bolte hai

var money=500
// back tick me use karna 
var str=`i have ${money} rs`
console.log(str)


// yha pe aap full name me agar space de rhe ho to aapko usse string ke andar me daal ke 
// specify karana padega
var obj={
    'full name':'hb',
    'age':20,
    city:'delhi'
}
console.log(obj['full name'])