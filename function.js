// function fun(){
//     console.log("Hello everyone")
// }
// // function yha pe output nhi dega becocz hamne kahi fxn ko call kiya hi nhi hai 

// // now call the function so your code will run
// fun() 

// var x=20
// console.log(x)
// console.log(p)
// // var p=20

// console.log('end')


//******************************************************************************************

var x=50
x++
function fun(){
    var a=10
    function inner(){
        var x=20;
        console.log(x);
        console.log(a);
    }
    console.log(x)
    inner()
}
fun()
