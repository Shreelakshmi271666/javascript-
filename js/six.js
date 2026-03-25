let array=["ravi","shastry","shree","lakshmi","sagar","sanjay"]
let no=[1,2,3,4,5,6,7,8,9,10]
console.log(array.concat(no))
console.log(array)
console.log(no)//aray doesn't change

let no1=[[1],2,3,4,5,6,7,8,9,10]
console.log(no1)
console.log(no1.flat())//flat used for single array

let no2=[[[1],2],3,4,5,6,7,8,9,10]
console.log(no2)
console.log(no2.flat(2))

let no11=[[[[[[[[[[[1],2],3],4],5],6],7],8],9],10]]
console.log(no11)// for on e array inside one aray
console.log(no11.flat(Infinity))//for more many array in array

let array1=["ravi","shastry","shree","lakshmi","sagar","sanjay","ravi"]
console.log(array1.includes("ravi"))//it checks elements are present or not nit returns boolean
console.log(array1.includes("reha"))
console.log(array1.includes("ravi","bindu"))//it only concentrate on first element not next one so it returns false
console.log(array.indexOf("bindhu"))//if absent it returns -1

console.log(array.indexOf("shree"))//it returns index value

let x="hello my name is shreelakshmi"
let y=(x.split(""))//split into letter
// console.log(y)
// let y1=(x.split(" "))//split into word
// console.log(y1)

let y2=(x.split("/"))//give,
console.log(y2)
console.log(y.join(" "))
console.log(array1.lastIndexOf("ravi"))//it returns last index of elemnt if duplicate elements are present

let array2=["ravi","shastry","shree","lakshmi","sagar","ravi"]
console.log(array2.pop())
console.log(array2.pop())
console.log(array2.pop())
console.log(array2.pop())
console.log(array2.pop())//pop delets last element in array
console.log(array2.pop())//it return pop elements
console.log(array2.pop())//if no element is present in array it returns undefined
console.log(array2)

console.log(array1.push("varsha"))//push returns total no of elements in array
console.log(array1)//elements add at end position
console.log(array1.reverse())

console.log(array1.shift())//it removes first element in array
console.log(array1.shift())
console.log(array1.shift())
console.log(array1.shift())
console.log(array1.shift())
console.log(array1.shift())
console.log(array1.shift())
console.log(array1.shift())
console.log(array1.shift())
console.log(array1)

console.log(array1.unshift("ravi"))//insert in the first position if array
console.log(array1.unshift("ravi1"))
console.log(array1.unshift("ravi2"))
console.log(array1)

let array3=["ravi","shastry","shree","lakshmi","sagar","ravi","sanjay","varsha"]
console.log(array3.slice(0,3))
console.log(array3.slice(3))
//console.log(array3.splice("ravi",2))//it takes initial element n next hoe much element will delete for unique value
//otherwise if duplicate elements are present it takes as element n index
console.log(array3)
console.log(array3.splice("ravi",5))
