 
// for(let i=1;i<=100;i++){

//     console.log(i)
// }
// for(let i=1;i<=10;i++){
//     console.log(i)
// }
// for(let i=50;i<=75;i++){
//     console.log(i)
// }
// for(let i=2;i<=100;i+=2){
//     console.log(i)
// }
// for(let i=5;i<=100;i+=5){
//     console.log(i)
// }

// let x=Number(prompt("Enter a value of x"))
// let y=Number(prompt("Enter a value of y"))
// if(isNaN(x)|| isNaN(y)||x>y){
//     alert("invalid")
// }
// else{
//     for(let i=x;i<=y;i++)
//         console.log(i)
// }
// let x=Number(prompt("enter a num:"))
// if(isNaN(x)||x<0){
//     console.log("invalid")
// }
// else{
//     for(let i=1;i<=10;i++){
//         console.log(`${x}*${i}=${x*i}`)
//     }
// }
let a=Number(prompt("enter a range 1 a"))
let b=Number(prompt("enter a range 1 b"))
let x=Number(prompt("enter a num:"))
if(isNaN(x)||isNaN(a) || isNaN(b)||a>b || x<0){
    console.log("invalid")
}
else{
    for(let i=a;i<=b;i++){
        console.log(`${x}*${i}=${x*i}`)
    }
}

// gauvahakur","Sasagr","Sanjay"]
// for(let i=0;i<Names.length;i++)
//     console.log(Names[i])

// let fruite=["apple","bananana","watermelon","papaya","grapes","Mango","Pineapple","orange","strawberray","Gauva"]
// for(let i=0;i,fruite.length;i++)
//     console.log(fruite[i].toUpperCase)

// let student=["shree","lakshmi","kvarshini","kavya","preethi","shrinishi","varun","prathiba","vandana","anusha"]
// for(let i=0;i<student.length;i++)
//     if(student[i]==="lakshmi"){
//         console.log(student[i].toUpperCase())
//     }
//     else{

//         console.log(student[i])
//     }

// let student=["shree","lakshmi","varshini","kavya","preethi","shrinishi","varun","prathiba","vandana","anusha"]
// for(i=0;i<student.length;i++){


//     let first=student[i].slice(0,1).toUpperCase()
//     let middle=student[i].slice(1,student[i].length-1)
//     let last=student[i].slice(-1).toUpperCase()
//     console.log(first+middle+last)
// }



// let student=["shree","lakshmi","varshini","kavya","preethi","shrinishi","varun","prathiba","vandana","anusha"]
// let new_arr=[]
// for(i=0;i<student.length;i++){
//   //new_arr.push(student[i].split("").reverse().join("").toUpperCase())
//   new_arr.unshift(student[i].toUpperCase())
// }
// console.log(new_arr)



// let student=["shree","lakshmi","shastry","varshini","kavya","preethi","shrinishi","ravi","varun","prathiba","vandana","anusha"]
// let new_arr=[]
// for(let i=0;i<student.length;i++){
//     if(student[i]=="ravi"|| student[i]=="shastry"){
//         new_arr.push(student[i].toUpperCase())     
//     }
//    else{
//     new_arr.push(student[i])
//    }
  
// }
// console.log(new_arr)
