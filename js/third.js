let p="ravishastry"
console.log(p.length)
console.log(p.charAt(3))
console.log(p.concat("hrllo"))
console.log(p.endsWith("r"))
console.log(p.startsWith("u"))
console.log(p.replace("s","y"))
console.log(p.toLowerCase())
console.log(p.toUpperCase())
console.log(p.split(""))
console.log(p.indexOf("h"))
console.log(p.includes("y"))
console.log(p.lastIndexOf("a"))
console.log(p.padEnd(15,"r"))
console.log(p.padStart(13,"p"))
console.log(p.repeat(6))




// let a1="shreelakshmi"
// let x=(a1.slice(0,4))
// console.log(x)
// let x1=(a1.slice(4,a1.length))
// console.log(x1)

// let x3=(a1.toUpperCase())
// console.log(x3)
// let x5=(a1.toUpperCase())
// console.log(x5)

// let x4="          shree      "
// console.log(x4.trimEnd)
// console.log(x4.trimStart)
// console.log(x4)




// let a="ravishastry"
// let b="banglore"
// let c="dheecodinglab"
// let a1=a.slice(6,a.length)
// let a2=a1.s

let q=100.889999
console.log(q)
console.log(q.toExponential())
console.log(q.toFixed(2))//without digit
console.log(q.toPrecision(7))//with digit
console.log(q.toLocaleString(4))
console.log(Math.abs(100.123))
console.log(Math.abs(-1223.90))
console.log(Math.sqrt(9))
console.log(Math.cbrt(125))
console.log(Math.ceil(100.2))//101
console.log(Math.floor(100.2))//100
console.log(Math.max(1,2,3,45,6,78,9))
console.log(Math.min(1,3,5,67,86.3))
console.log(Math.ceil(Math.random()*100))


//let a=Math.floor(Math.random()*10).toString();
// let b=Math.floor(Math.random()*10).toString()
// let c=Math.floor(Math.random()*10).toString()
// let d=Math.floor(Math.random()*10).toString()
// let e=Math.floor(Math.random()*10).toString()
// let f=a.concat(b).concat(c).concat(d).concat(e);
// console.log(f)


let a="ravishastry"
let address="banglore"
let place="dheecodinglab"

let n_fh=a.slice(0,a.length/2)
let n_sh=a.slice(a.length/2)

let n_a=n_fh.concat(address).concat(n_sh)

let n_a_fh=n_a.slice(0,n_a.length/2)
let n_a_sh=n_a.slice(n_a.length/2)

n_a_c=n_a_fh.concat(place).concat(n_a_sh)
let nac5=n_a_c.repeat(5)

let nac5_fh=nac5.slice(0,nac5.length/2)
let nac5_sh=nac5.slice(nac5.length/2)

let res=nac5_fh.concat(a.toUpperCase(a)).concat(nac5_sh)
console.log(res)