// function without variable
function greet(){
    console.log("Hello good morning to all")
    console.log("This is shreelakshmi")
    console.log("Happy holi")
}
greet()

//fuction with variable
function add(a=10,b=20){
    let c=a+b
    console.log(c)
}
add()

// function sub(a=prompt("enter first no:"),b=prompt("enter second no:")){
//     let c=a-b
//     console.log(c,"this is sustraction")
// }
// sub()

//fuction with local variable
function add1(){
    let a=100
    let b=200
    let c=a+b
    console.log("the addition",c)
}
add1()

function sub1(){
    let a=200
    let b=100
    let c=a-b
    console.log(c,"this is substraction")
}
sub1()

function concate(a="shree",b="lakshmi"){
    let c=a.concat(b)
    console.log(c)
}
concate()

function rep(a="shree",b=12){
    let c=a.repeat(b)
    console.log(c)
}
rep()

function slice(a="Shree"){
    let c=a.slice(2)
    console.log(c,"this is slice")
    console.log("the Uppercase is",a.toUpperCase())
    console.log("the lowercase is ",a.toLowerCase())
    console.log(a.replace("h","i"))
    console.log(a.endsWith("h"))
    console.log(a.includes("s"))
    console.log(a.charAt(3))
    console.log(a.lastIndexOf("e"))
}
slice()


function index(a="Lakshmi"){
    let c=a.indexOf("a")
    console.log(c)
}
index()

function arith(a=10,b=20){
    console.log("The sum is",a+b)
    console.log("the substraction is",a-b)
    console.log("the product is",a*b)
    console.log("the modulas is",a%b)
    console.log("the integer division ",a/b)
    console.log("the exponential is",a**b)
}
arith()

function comp(a=100 ,b=300){
    console.log(a==b)
    console.log(a!=b)
    console.log(a>b)
    console.log(a<b)
    console.log(a>=b)
    console.log(a<=b)
}
comp()

function ass(a=100,b=300){
    console.log(a+=b)
    console.log(a-=b)
    console.log(a*=b)
    console.log(a/=b)
    console.log(a%=b)
}
ass()

function logical(a=
    'True',b="False"){
    console.log(a && b,"the and operation")
    console.log(a||b,"the or operation")
    console.log(~a)
}
logical()
console.log("*****************************************************8")

//function with global variable

a=["shree","bat","car","dog",3,6,9,24]

function vof(){
    console.log(a)
    
    console.log(a.valueOf(6))
    console.log(a.indexOf("car"))
    console.log(a.pop())
    console.log(a.pop())
    console.log(a.push("key"))
    console.log(a.toString())
}
vof()

//passing the value in function name
function add(a,b){
    let c=a+b
    console.log(c)

}
add(10,20)

function concat(a,b){
    let c=a.concat(b)
    console.log(c)
}
concat("shree","hi")

function sub(a,b) {
    let c=a-b
    console.log(c)
  }
  sub(290,345)

