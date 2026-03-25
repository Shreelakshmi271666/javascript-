// let sum=0
// for(let i=0;i<=100;i++){
//     if(i%2==0){
//       sum=sum+i  
//     }
// }
// console.log(sum)
    
// let sum1=0
// for(let i=0;i<=100;i++){
//     if(i%2!=0){
//       sum1=sum1+i  
//     }
// }
// console.log("sum of odd",sum1)

// let a=100
// let prime=true
// for(let i=2;i<a;i++){
//     if(a%i===0){
//         console.log(i)
//         prime=false
//     }
// }

// n=Number(prompt("enter a num:"))
// fact=1
// for(let i=1;i<n;i++){
    
// fact*=i
// }



// console.log(fact)

a=123
let prime=true
for(let i=2;i<Math.floor(Math.sqrt(a));i++){
    if(a%i===0){
        console.log(i)
        prime=false
        break
    }
}
if(prime){
    console.log("prime")
}
else{
    console.log("not prime")
}


for(let i=10;i>=1;i--){
    console.log(i)
}