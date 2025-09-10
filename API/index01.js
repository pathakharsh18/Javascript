// key API and without Key API-free wala without Key API hota hai
// jo backend se data frontend me leke aat hai usse hm API bolte hai
// ye simple sa ek link hai iss link pe hm call karenge to hamme data milega ek raw data milega
// API ek live link hai
// browser ka ek       fetch hota hai 
// since yha se hm jab fetch me URL call kar rhe hai to wha se hame ek response milega aur wo respons ek promis hoga usse handle karne ke liye pahla then use kar rhe hai
// uss promis ko ham ek obj me convert kar rhe hai json ke through aur json me promis return karega to usse fir se handle karne ke liye hm then use kar rhe hai

const URL="https://dog.ceo/api/breeds/image/random";
const btn=document.getElementById('btn')
btn.addEventListener('click',()=>{
    fetch(URL)
   .then((res)=>{
    console.log(res)
    return res.json()
   })
   .then((data)=>{  //yha pe data aya hoga promise ka becoz response.json ek promis return karta hai
    console.log(data);
    // const img=document.createElement('img');
    // img.setAttribute('src',data.message)
    // console.log(img);

    // const body=document.querySelector('body');
    // body.appendChild(img)

    const img=document.getElementById('img');
    img.setAttribute('src',data.message);

   })
})
