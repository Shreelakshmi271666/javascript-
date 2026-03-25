// let age=Number(prompt("Enter a age:"))
// if(age>120 && age<=0){
//     console.log("please enter proper age")
// }
// else if(age>=18){
//     console.log("eligible for vote")
//     let gen=prompt("Enter a gender").toLowerCase()
//     if(gen==male)or(gen==m) {
//         console.log("Standin male line")
//     }
//     else{
//         console.log(Stand in frmale line)
//     }
// }
// else if(age<18){
//     console.log("not eligible for vote")
// }
// else{
//     alert("please enter avalid input")
// }


// let amt=prompt("enter a amount:")
// dis=0
// if(amt<5000){

//     dis=0
// }
// if(amt>=10000){
//     dis=10
// }
// else if(amt>=9000){
//     dis=9
// }
// else if(amt>=8000){
//     dis=8
// }
// else if(amt>=7000){
//     dis=7
// }
// else if(amt>=6000){
//     dis=6
// }
// else if(amt>=5000){
//     dis=5
// }
// else{
//     alert("Invalid input")
// }
// total=amt-(amt*(dis/100))
// console.log("purchase amount:",amt)
// console.log("discount:",dis)
// console.log("total amount:",total)



// let java = Number(prompt("enter a  marks1: "))
// let python = Number(prompt("enter a  marks2:"))
// let c = Number(prompt("enter a  marks3:"))
// let os = Number(prompt("enter a  marks4:"))
// let dbms = Number(prompt("enter a  marks5:"))
// total = java + python + c + os + dbms

// if (isNaN(total)) {
//     alert("Invalid input")
// }
// else if (java < 0 || java > 100 || python < 0 || python > 100 || c < 0 || c > 100 || dbms < 0 || dbms > 100 || os < 0 || os > 100) {
//     console.log("Invalid marks")
// }
// else {

//     per = (total / 500) * 100
//     if (per >= 85) {
//         console.log("Distinction")
//     }
//     else if (per >= 65) {
//         console.log("First class")
//     }
//     else if (per >= 50) {
//         console.log("second class")
//     }
//     else if (per >= 35) {

//         console.log("pass class")
//     }
//     else {

//         console.log("fail")
//     }

// }


// units=Number(prompt("Enter a units:"))
// amt=0
// if(units<=0 || isNaN(units)){
//     console.log("Invalid input")
// }
// else{
//     if(units>400){
//     amt+=(units-400)*10
//     units=400
//     }
//     if(units>200){
//         amt+=(units-200)*8
//         units=200
//     }
//     if(units>100){
//         amt+=(units-100)*6
//         units=100
//     }
//     if(units>0){
//         amt+=(units-0)*4

//     }
//     console.log("total amount",amt)


// }
//ATM poblem
amt = Number(prompt("Enter a amount:"))
if (isNaN(amt) || amt < 0) {
    alert("please provide the proper input")
}
else {

    if (amt >= 500) {
        let notes = Math.floor(amt / 500)
        console.log(notes, "===500")
        amt -= (notes * 500)

    }

    if (amt >= 200) {
        let notes = Math.floor(amt / 200)
        console.log(notes, "===200")
        amt -= (notes * 200)

    }

    if (amt >= 100) {
        let notes = Math.floor(amt / 100)
        console.log(notes, "===100")
        amt -= (notes * 100)

    }
    if (amt >= 50) {
        let notes = Math.floor(amt / 50)
        console.log(notes, "===50")
        amt -= (notes * 50)

    }
    if (amt >= 20) {
        let notes = Math.floor(amt / 20)
        console.log(notes, "===20")
        amt -= (notes * 20)

    }
    if (amt >= 10) {
        let notes = Math.floor(amt / 10)
        console.log(notes, "===10")
        amt -= (notes * 10)

    }
    if (amt >= 5) {
        let notes = Math.floor(amt / 5)
        console.log(notes, "===5")
        amt -= (notes * 5)

    }
    if (amt >= 2) {
        let notes = Math.floor(amt / 2)
        console.log(notes, "===2")
        amt -= (notes * 2)

    }
    if (amt >= 1) {
        let notes = Math.floor(amt / 1)
        console.log(notes, "===1")
        amt -= (notes * 1)

    }
    console.log(amt)
}