// let pr1 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve('promise1 resolved data');
//     },5000);  
// })

// let pr2 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve('promise2 resolved data');
//     },2000);   
// })

// console.log('start');
// async function handlePromise(){
//     console.log('Hello World');
//     let data1 = await pr1;
//     console.log(data1);
//     console.log('console after resolved');
//     let data2 = await pr2;
//     console.log(data2);
// }
// handlePromise();
// console.log('End');

let pr1=new Promise((res,rej)=>{
    setTimeout(()=>{
        res("promise1 data resolved")
    },5000)
})
let pr2=new Promise((res,rej)=>{
    setTimeout(()=>{
        res("promise2 data resolved")
    },3000)
})

async function handlePromise() {
    console.log("hello hb")
    let data1=await pr1;
    console.log(data1);
    let data2=await pr2;
    console.log(data2);
}
handlePromise();
console.log("end")


// async function fetchData(){
//     return "Data mil gya";
// }
// fetchData()
//     .then((x)=>{
//         console.log(x);
//     })