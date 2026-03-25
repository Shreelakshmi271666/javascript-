let d=new Date()
console.log(d.getHours())
let h=d.getHours
if(h>5 && h<12){
    console.log("Good Morning")
}
if(h>12 && h<17){

    console.log("good afternoon")
}
if(h>17 && h<21){
    console.log("good evening")

}
else{
    console.log("Good night")
}