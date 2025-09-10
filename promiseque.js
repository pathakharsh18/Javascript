let pr1=new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve('promise1 data resolve')
    
    },10000)
})
let pr2=new Promise((res,rej)=>{
    setTimeout(()=>{
        res('promise2 data resolve')
    },5000)
})
function fetchData(){
    console.log('hello')
        pr1
        .then((x)=>{
            console.log(x)
        })
        console.log('world')
        pr2
        .then((x)=>{
            console.log(x)
        })
}
console.log('hi')
fetchData()
console.log('end')