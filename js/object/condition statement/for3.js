// for(let i=10;i>=1;i--){
//     console.log(i)
// }
// console.log("**************************************************")
// for(let i=100;i>=1;i--){
//     console.log(i)
// }
// console.log("**************************************************")
// for(let i=50;i>=25;i--){
//     console.log(i)
// }
// console.log("**************************************************")

// for(let i=0;i<=100;i-=5)
//     console.log("multiples of 5",i)

// console.log("**************************************************")

// for(let i=0;i<=100;i-=10)
//     console.log("multiples of 10",i)

// console.log("**************************************************")

// let a=Number(prompt("enter a range of a:"))
// let b=Number(prompt("enter a range of b"))
// if(isNaN(a)|| isNaN(b)||a>b){
//     console.log("invalid input")
// }
// else{

//     for(let i=a;i<=b;i++)
//         console.log(i)
// }

// console.log("******************************************")


// let sum=0
// for(let i=100;i>=0;i++){
//     if(i%3==0){
//         sum+=i
        
//     }

// }
// console.log(sum)

// let a=Number(prompt("enter a range a of a: "))
// let b=Number(prompt("enter a range of b:"))
// let sum=0
// if(isNaN(a)|| isNaN(b)||a<b){
//      console.log("invalid input")
// }
// else{

//     for(let i=a;i<=b;i++){
//         if(i%10==0){
//             sum+=i
            
//         }
        
//     }
//     
// }
// console.log(sum)

//  let sum=0
// for(let i=0;i<=100;i++){
//     if(i%3===0 && i%2==0){
//         sum+=i
        
//     }

// }
// console.log(sum)

// n=Number(prompt("enter a num:"))
// let fact=1
// let sum=0
// for(let i=n;i>=1;i--){

//     fact*=i
//     sum+=i
// }
// console.log(fact)
// console.log(sum)

//
// let n=Number(prompt("How many numbers u want to add:"))

// let sum=0
// for(let i=0;i<=n;i++){
//     // let num=Number(prompt("enter a num"))
//    sum=sum+num(num[i])
// }
// console.log(sum)

// let arr=["Apple","Mango","ravi","banana","Grapes","shastry","pineappple","orange"]
// let rev=[]
// let k=0
// for (let i=arr.length-1;i>=0;i--){
//     if((arr[i]=="ravi" ) || (arr[i]=="shastry")) {

//         new_arr.push(arr[i].split("").reverse().join("").toUpperCase())
//     }
//     else{

//         new_arr.push(arr[i])
//     }

// }
// console.log(new_arr)


let arr=["Apple","Mango","ravi","banana","Grapes","shastry","pineappple","orange"]
let rev=[]
let k=0
for (let i=arr.length-1;i>=0;i--){
    if((arr[i]=="ravi" ) || (arr[i]=="shastry")) {
        let srt=[]
        for(let j=arr[i].length-1;j>=0;j--)

            arr+=arr

        console.log(arr[i].toUpperCase())
    }

    else{

        rev.push(arr[i])
    }

}
console.log(rev)

