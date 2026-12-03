// function savetodb(data){  
//     return new Promise((resolve,reject)=>{
//         let internetspeed=Math.floor(Math.random()*10)+1;
//         if(internetspeed>4){
//             resolve("saved");
//         }else{
//             reject("unsaved");
//         }
//     });
// }

// savetodb("pushpa").then((result)=>{
//         console.log("promise was fulfilled");
//         console.log("result:",result);
//         return savetodb("latha");
//     })
//     .then((result)=>{
//         console.log("data2 saved");
//         console.log("result:",result);
//         return savetodb("kalva");
//     })
//     .then((result)=>{
//         console.log("data 3 saved");
//         console.log("result:",result);
//     })
//     .catch((error)=>{
//         console.log("promise was rejected");
//         console.log("result:",error);
//     });
// h1=document.querySelector("h1");
// function changeColor(color,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             let num=Math.floor(Math.random()*5)+1;
//             if(num>3){
//                 reject("promise rejected");
//             }
//             h1.style.color=color;
//             resolve("color changed");
//         },delay);
//     });
// }

// async function demo(){
//     try{
//         await changeColor("red",1000);
//         await changeColor("green",1000);
//         await changeColor("blue",1000);
//         await changeColor("orange",1000);
//     }catch(err){
//         console.log("error caught");
//         console.log(err);
//     }
//     console.log("number=",9);
// }

// changeColor("red",1000)
//     .then(()=>{
//         console.log("red completed");
//         return changeColor("blue",1000);
//     })
//     .then(()=>{
//         console.log("blue completed");
//         return changeColor("orange",1000);
//     })
//     .then(()=>{
//         console.log("orange completed");
//     })
// async function greet(){
//     // throw "weak connection"
//     return "hello";
// }
// greet()
//     .then((result)=>{
//         console.log("resolved:",result);
//     })
//     .catch((err)=>{
//         console.log("rejected",err);
//     })
// function getNum(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             let num=Math.floor(Math.random()*10)+1;
//             console.log(num);
//             resolve();
//         },1000);
//     });
// }

// async function demo(){
//     await getNum();
//     await getNum();
//     getNum();
// }
// let jsonres =
// '{"activity":"Teach your dog a new trick","availability":0.15,"type":"relaxation","participants":1,"price":0.05,"accessibility":"Minor challenges","duration":"minutes","kidFriendly":true,"link":"","key":"1668223"}'
// console.log(jsonres);
// let validres=JSON.parse(jsonres);
// console.log(validres)

// let url="https://www.boredapi.com/api/activity";
// fetch(url)
// .then((response)=>{
//     console.log(response);
//     return response.json();
// })
// .then((data)=>{
//     console.log("data1:",data.activity);
//     return fetch(url);
// })
// .then((response)=>{
//     return response.json();
// })
// .then((data2)=>{
//     console.log("data2:",data2.activity);
// })
// .catch((err)=>{
//     console.log(err)
// })

let url="https://www.boredapi.com/api/activity";
async function getActivity(){
    try{
        let res=await fetch(url);
        let data=await res.json();
        console.log(data.activity);

        let res2=await fetch(url);
        let data2=await res2.json();
        console.log(data2.activity);
    }catch(e){
        console.log("error",e);
    }
}