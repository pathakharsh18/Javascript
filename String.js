// js me string ko aap single aur double quotes kissi me likh sakte ho

var x="Hello everyone India is Democratic country ,is everyone is self independent  "
// var y="kuchh bhi string"
var y='hb'

var z=x+" "+y
console.log(z)

// replace karna kissi element to particular se replace kara do

console.log(x.replace('is','IS'))

console.log(x.replaceAll('is','IS'))
console.log(x.toLowerCase())
console.log(x.toLocaleUpperCase())

// + rahega to hamsesha concat hoga aur sabhi case me multiply devide and - me sabhi jagah pe no 
// ke tarah treat hoga

var temp=3+4*7+6
console.log(temp)

var t1=3+4+"6"+1+2
console.log(t1)


// split=> kitne tukado me kar sakte ho-that is wo array me convert ho jayega har ek space ke saath

var a=x.split(" ")
console.log(a)

var h="abc.zip"
console.log(h.split(".")[0]+".pdf")

