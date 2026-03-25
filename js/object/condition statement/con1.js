if(true)                       //done
    console.log("done")
else
    console.log("not done")  

if(false)                     // not done
    console.log("done")
else
    console.log("not done")

if(null)                      // not done
    console.log("done")
else
    console.log("not done")

if(" ")
    console.log("done")      //done
else
    console.log("not done")

if("")
    console.log("done")       // not done
else
    console.log("not done")

if(NaN)                      // not done
    console.log("done")
else
    console.log("not done")

if(undefined)                  //not done
    console.log("done")
else
    console.log("not done")

if(!true)                  //not done
    console.log("done")
else
    console.log("not done")

if(!false)                  //done
    console.log("done")
else
    console.log("not done")

print("********************************************************************************")
let age = Number(prompt("Enter a age"))
if(age==18){
    print("eligible for vote")
}   
else{
        print("Not eligible for vote")
}