// let pr=new Promise((res,rej)=>{
//     setTimeout(()=>{
//         rej('promise rej');
//     },3000)
// }
// )
let pr=new Promise((res,rej)=>{
    setTimeout(()=>{
        rej('promise rej')
    },3000)
})
console.log("start")

pr
    .then((x)=>{
        console.log(x)
    })
    .catch((x)=>{
        console.log("rej ho gya")
    })

console.log("end")


// isme start aur end pahle aa ja rhe hai print hoke aur resolve wali chiz baad me print ho rhi hai iske pichhe ka reason plz explain karo ??


// Is code mein start aur end pehle print ho rahe hain aur promise resolved baad mein print ho raha hai kyunki JavaScript asynchronous nature follow karti hai.

// Yahaan pe:

// console.log("start") sabse pehle execute hota hai, toh start print ho jaata hai.
// Phir promise pr ka execution start hota hai, jo ki asynchronous hai. Yahaan pe setTimeout use kiya gaya hai jo 3000 milliseconds (3 seconds) baad execute hoga.
// JavaScript code line-by-line synchronous order mein execute karti hai, lekin jab kisi asynchronous operation (jaise ki promises ya setTimeout) ka samna karti hai, toh wo usko Web API ya callback queue mein bhej deti hai aur code execution aage badhata hai.
// Isi wajah se console.log("end") agle line pe aata hai aur turant print ho jaata hai.
// 3 seconds ke baad setTimeout callback execute hota hai aur promise resolved state mein chala jaata hai, jiski wajah se .then mein diya gaya callback function console.log(x) execute hota hai aur promise resolved print hota hai.
// Is process ko Event Loop aur Callback Queue ke concept se samjha ja sakta hai. JavaScript asynchronous callbacks ko pehle queue mein daal deti hai aur jab synchronous code execute ho jaata hai, tab event loop us queue mein se pending callbacks ko execute karta hai.

// Toh output kuch is tarah hoga:

// arduino
// Copy code
// start
// end
// promise resolved

// You said:
// ye call back queue kya hai
// ChatGPT said:
// ChatGPT
// Callback Queue JavaScript ke asynchronous execution ka ek part hai jo event loop ke saath kaam karta hai. Yeh queue mein woh saare asynchronous callbacks ko store karta hai jo execute hone ke liye ready hain.

// Jab koi asynchronous operation (jaise ki setTimeout, setInterval, ya promise) complete ho jaata hai, tab uska callback function Callback Queue mein add ho jaata hai, lekin wo turant execute nahi hota. Event loop continuously check karta hai ki jab call stack empty ho, tab Callback Queue se ek callback uthake usko call stack mein daal kar execute karwaaye.

// Kaise kaam karta hai:
// Call Stack: Synchronous code ko line-by-line execute karta hai. Jab tak call stack empty nahi hota, tab tak asynchronous callbacks ka execution nahi hota.

// Callback Queue: Asynchronous callbacks, jaise ki timers (setTimeout), DOM events, aur API responses ke callback functions ko yahaan queue ki tarah rakha jaata hai.

// Event Loop: Event loop ka kaam yeh hota hai ki wo continuously check karta rahe ki call stack empty hai ya nahi. Agar call stack empty hai, toh wo Callback Queue se pehla callback function uthata hai aur usko call stack mein execute hone ke liye daal deta hai.

// Example se samajhte hain:
// javascript
// Copy code
// console.log("start");

// setTimeout(() => {
//     console.log("inside setTimeout");
// }, 2000);

// console.log("end");
// Execution Steps:
// console.log("start") synchronous hai, toh turant call stack mein chala jaayega aur start print ho jaayega.
// setTimeout asynchronous hai, toh wo 2000 milliseconds ka timer set kar dega aur apne callback ko Callback Queue mein daal dega.
// console.log("end") bhi synchronous hai, toh call stack mein turant execute hoga aur end print ho jaayega.
// 2000 milliseconds ke baad, setTimeout ka callback Callback Queue mein aata hai.Jab call stack empty hota hai, toh Event Loop Callback Queue se callback uthata hai aur inside setTimeout print hota hai.
// Output:
// arduino
// Copy code
// start
// end
// inside setTimeout
// Callback Queue aur Event Loop asynchronous code ko manage karte hain taaki JavaScript single-threaded hone ke bawajood bhi efficient asynchronous behavior achieve kar sake.



//************************************************************/
// imp

// Acha question hai! JavaScript ka asynchronous behavior samajhna bahut zaruri hai, aur yahi tum pooch rahe ho ki Promise aur setTimeout ka coordination kaise hota hai. Let's break it down step-by-step:

// 1. JavaScript Execution Model
// JavaScript ek single-threaded language hai jo event loop ka use karti hai asynchronous tasks handle karne ke liye. Important concepts yeh hain:

// Call Stack: Synchronous code yahan execute hota hai. Jo kaam ek time pe ho sakta hai, wo call stack pe hota hai.
// Web APIs: Yeh browser-provided feature hai jahan asynchronous tasks (e.g., setTimeout, HTTP requests) process hote hain.
// Callback Queue: Jab asynchronous task complete ho jata hai, uska callback queue me push hota hai.
// Event Loop: Event loop ka kaam hai, call stack khali hote hi callback queue ke tasks ko wapas stack me dalna.