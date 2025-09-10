// for(var i=0;i<5;i++){
//     setTimeout(()=>{
//         console.log(i);
//     },3000)
// }
// since var jo hamara hota hai wo ek functional scope/global level pe  hota hai to usme har baari ek hi i ja raha hoga

for(let i=0;i<5;i++){
      // setTimeout(()=>{
      //   console.log(i);
      // }
      setTimeout(()=>{
        console.log("hb")
      }

      )

      )
}
// isme let ek block scope ke liye hota hai to har baari ek naya block ban rha hoga/new memory ban rha hoga 