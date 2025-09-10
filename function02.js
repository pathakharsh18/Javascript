// ek fun apne anadr se ek funtion ko return karwata hai usse higher order function bolte hai
// ya fir apne anadr as an argument kissi function bhej de 
function fun(p){
    p()
    var a=()=>{
        console.log('hello hb')
    };
    return a;
}
 var b=()=>{
    console.log('hp');
 }

var y=fun(b)
console.log(y)

