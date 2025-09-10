// var x=20;
// console.log(x);
// function fun(){
//     var a=10;
//     console.log(a);
//     console.log(x);
// }
// fun();
// console.log(p);
// var p=30;
// console.log(p);
// console.log(a);
// console.log('end');

var a=20;
var x=50
function outer(){
    var x=40
    function inner(){
        var a=30
        console.log(a)
        x++
        console.log(x)
    }
    return inner
}
var p=outer()
p()
p()
var x=outer()
x()





// Ye sahi point hai, lekin yahan pe "closure" concept kaam karta hai jo JavaScript mein lexical scoping aur memory management ka hissa hai. Jab outer function inner ko return karta hai, tab ye inner function us environment (scope) ke saath attach ho jata hai jisme ye bana tha, yani outer function ke scope ke saath. Is environment ko "closure" kehte hain.

// Iska matlab ye hai ki jab tak inner function ka reference (yahan p) kisi variable mein stored hai aur use kiya jaa raha hai, JavaScript garbage collector ko ye pata hota hai ki is environment ki zarurat hai aur wo us environment ko (aur uske variables ko) delete nahi karega.

// To is case mein, pehli baar jab outer function execute hota hai aur inner ko return karta hai, to inner apne sath outer ke scope ko bhi yaad rakhta hai (x = 40 wali value ko). Jab hum p() call karte hain, to inner apne closure se x ko access kar sakta hai aur usme increment kar sakta hai. Iske baad bhi inner ka reference p mein store hai, to JavaScript garbage collector ye scope delete nahi karta kyunki p ab bhi us scope ko access kar raha hai.

// Jab p() doosri baar call hota hai, tab bhi wahi outer ka scope use hota hai jisme x ko pehle hi increment kar diya gaya tha. To closure hone ki wajah se x ki value retained rahi.

// Agar outer ka result kisi variable mein store na hota, ya inner ka reference delete ho jata, tab garbage collector outer ka scope memory se delete kar deta.

// Yahi reason hai ki pehli call ke baad bhi outer ke scope ko delete nahi kiya gaya kyunki inner ka reference ab bhi us scope ko hold karke rakhta hai closure ke zariye.