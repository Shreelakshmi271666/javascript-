// let num=Number(prompt("enter a number"))
// if(num==0){
//     console.log("num is zero")
// }
// else if(num>=0){
//     console.log("num is Positive")
// }
// else{
//     console.log("num is negative")
// }

// let gen=prompt("enter a gender").toLowerCase()
// if(gen=="male"|| gen=="m"){
//     console.log("Male")
// }
// else if(gen=="female"|| gen=="f"){
//     console.log("Female")
// }
// else{
//     console.log("others")
// }

let age=Number(prompt("Enter a age"))
if(age>=120 || age<=0){

    alert("please provide valid age")
}
else if(age>=18){
    console.log("eligible for vote")
}
else if(age<18){
    console.log("not eligible")
}
else{
    console.log("invalid input")
}

let user=prompt("select option BALANCAE,DEPOSIT,WITHDRAW").toLowerCase()  
if(user=="balance"||user=="b"){

    console.log("you have selected balance")
}
else if(user=="deposite"||user=="d"){

    console.log("you have selected deposite")
}
else if(user=="withdraw"||user=="w"){

    console.log("you have selected withdraw")
}
else{
    console.log("valid input")
}