async function fun(){
    // let x = "hello";
    let x = new Promise((res,rej)=>{
        res("hello")
    })
    return x;
}

let y = fun();

console.log(y)

var pr = new Promise((res,rej)=>{
    setTimeout(()=>{
        res("promise resolved data")
    },3000)
})

async function fetchData(){
   var x  = await pr;
   console.log(x);
}

fetchData();

// let pr1=new Promise((res,rej)=>{
//     setTimeout(()=>{
//         res('fine')
//     },3000)
// })

// async function fetchData(){
//     console.log('sab sahi hai')
//     let data=await pr1;
//     console.log(data); 
// }
// fetchData();
// console.log('end')