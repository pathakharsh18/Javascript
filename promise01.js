// // function check(kalMilengekya){
// //     let pr=new Promise((res,rej)=>{
// //         setTimeout(()=>{
// //             if(kalMilengekya){
// //                 res("party hoga party")
// //             }
// //             else{
// //                 rej("chalo koi nhi")
// //             }
// //         },3000)
// //     })
// //     return pr;
// // }
// // check(true)
// //     .then((x)=>{
// //         console.log(x);
// //     })
// //     .catch((x)=>{
// //         console.log(x); 
// // })
// function check(kalMilengekya){
//     let pr=new Promise((res,rej)=>{
//         setTimeout(()=>{
//             if(kalMilengekya){
//                 res("Party hoga")
//             }
//             else{
//                 rej("Party nhi hoga")
//             }
//         },3000)
//     })
//     return pr;
// }
// check(true)
//      .then((x)=>{
//         console.log(x);
//      })
//      .catch((x)=>{
//         console.log(x)
//      })

function check(kalMilengekya){
    let pr=new Promise((res,rej)=>{
        if(kalMilengekya){
            return res("Party hoga")
        }
        else{
            return rej("Party nhi hoga")
        }
    })
    return pr;
}
console.log("HHHHHHHHHHHHH")
check(true)
    .then((x)=>{
        console.log(x);
     })
    .catch((x)=>{
        console.log(x);
     })

     console.log("HHHHHHHHHHHHHPPPPPPPP")






//**************************************************************/
// imp


// When check(true) is called:

// Step 1: Function Execution

// check(true) call stack pe aata hai.
// Promise constructor execute hota hai aur setTimeout call hota hai.
// setTimeout ka kaam Web API ko de diya jata hai, aur check function ke andar jo return pr; hai, wo immediately return ho jata hai.
// Yahan pr ek pending promise hoti hai, jo abhi neither resolved hai na rejected.
// Step 2: setTimeout ka Execution

// setTimeout ka timer 3 seconds ke liye chalu ho jata hai, aur check function apna kaam karke call stack se nikal jata hai.
// setTimeout ka callback function (jo if (kalMilengekya) ... hai) Web API me wait kar raha hota hai.
// Step 3: Callback Queue

// 3 seconds ke baad, setTimeout ka callback callback queue me push hota hai.
// Step 4: Event Loop

// Event loop check karta hai ki call stack khali hai ya nahi.
// Agar call stack khali hoti hai, to callback queue se setTimeout ka callback function call stack me push hota hai.
// Ab res("party hoga party") execute hota hai, jo promise ko resolve kar deta hai.
// Step 5: .then() Execution

// Jaise hi promise resolve hota hai, .then() me diya hua callback queue me push hota hai.
// Event loop phir se check karta hai ki call stack khali hai ya nahi, aur callback .then() ka code execute karta hai: console.log("party hoga party").
// Key Point: Why return Works Before the 3-Second Delay
// Jab check() call hota hai, return pr; immediately execute hota hai kyunki setTimeout asynchronously chal raha hai.
// setTimeout ka kaam Web API me chala gaya hota hai, aur check ka return statement tab tak execute ho chuka hota hai.
// Yahi reason hai ki promise pending state me turant return ho jata hai. Asynchronous code (setTimeout) ka result baad me resolve hota hai.
// Summary
// return pr synchronous hai, aur isi wajah se check function ka result turant call stack se return ho jata hai.
// setTimeout ka callback 3 seconds ke baad execute hota hai, par wo Web API -> Callback Queue -> Event Loop ke process ke through execute hota hai.
// Promise ke .then() aur .catch() bhi asynchronous hote hain, aur tabhi fire hote hain jab promise resolve/reject hota hai.





