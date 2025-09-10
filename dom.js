// 📌 DOM (Document Object Model) Ki Definition:
// DOM ek programming interface hai jo ek web page ka structure tree format me represent karta hai, jisme har HTML element ek node hota hai. Iske madhyam se JavaScript kisi bhi web page ke elements ko access, modify, add, ya delete kar sakta hai.

// ⚡ Simple shabdon me: DOM ek virtual representation hai jo JavaScript ko web page ke elements ko control karne ki power deta hai. 🚀







// You said:
// interface se kya matlb hai
// ChatGPT said:
// 📌 Interface Ka Matlab Kya Hai?
// 💡 Interface ek tarika hai jisse do cheezein aapas me baat kar sakti hain.

// Agar simple shabdon me samjhein, to interface ek bridge ki tarah hota hai jo do systems ya components ko connect karta hai aur unke beech interaction allow karta hai.

// 🔹 Interface Ka Real-Life Example
// Socho tum ek TV remote use kar rahe ho:

// Remote ka interface buttons hote hain.
// Tum button press karte ho (interaction).
// TV volume badhata ya channel change karta hai (output).
// 🔹 Tumhe TV ke andar ka technical system nahi pata, bas tum remote ka interface use kar rahe ho!

// 🔹 Programming Me Interface Kya Hota Hai?
// Programming me interface ek set of rules ya methods hota hai jo batata hai ki ek system ko kaise access karna hai.

// 🖥️ Interface Ka Example: DOM
// Web page ke elements ko access aur modify karne ke liye JavaScript ek interface provide karta hai.
// Yeh interface document object ke form me hota hai.
// Example:

// js
// Copy
// Edit
// document.getElementById("myHeading").innerHTML = "Hello, Interface!";
// 👉 Yaha document ek interface hai jo HTML elements ko JavaScript se control karne ki permission deta hai.

// 🔹 Final Summary
// ✅ Interface ek tarika hai jo do systems ko aapas me connect karta hai.
// ✅ JavaScript me DOM ek interface provide karta hai jo HTML elements ko control karne deta hai.
// ✅ Real life me, TV remote ek interface jaisa kaam karta hai jo TV ko control karne me help karta hai.
// dom ke help se jo bhi html ya css ki property lagana hai hm usse lahga sakte hai
// jab ham id se element ko select karte hai to directly hame element milta hai
// jab hm tag se select karte hai to hame ek arr ke form mer milta hai
// basically aap dom js ke through koi bhi element select kar sakkte ho aur fir uspe css ki 
// property apply kar sakte ho.....

// const head = document.getElementById('head');
// const head = document.querySelector('#head')
// console.log(head);

// head.style.color="red";
// head.style.border = "2px solid black"
// head.style.backgroundColor="teal"
// head.style.width="60vw";
// head.style.padding="20px"

// const pargraph = document.getElementsByTagName('p');
// const paragraph = document.querySelectorAll('p');
// console.log(paragraph)
// paragraph[0].style.border="2px solid red"
// paragraph[1].style.border="2px solid red"
// paragraph[2].style.border="2px solid red"

// for(let p of paragraph){
//     p.style.border="2px solid red"
// }
// const spclPara = document.getElementsByClassName('spclPara');
// const spclPara = document.querySelectorAll('.spclPara')
// console.log(spclPara);

// for(let para of spclPara){
//     para.style.backgroundColor="blue";
//     para.style.color="yellow"
// }

// queryselector se aap getElementby id,class,tag sabhi ko select kar sakte hai
// since querySelector se ek hi chiz return hoga aur quertySelectorAll se sabhi para select
// ho jayenge...arr ke form me hi aata hai

const head=document.getElementById('head')
console.log(head)

head.style.color="red"
head.style.border="2px solid black"
head.style.backgroundColor="aqua"
head.style.width="60vw"

const para=document.getElementsByTagName('p')
console.log(para)

for(let p of para){
    p.style.border="2px solid red"
}

const spclPara=document.getElementsByClassName('spclpara')
console.log(spclPara)

for(let p of spclPara){
    p.style.backgroundColor="yellow"
    
}