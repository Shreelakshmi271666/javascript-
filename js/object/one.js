let emp={
    name:"shree",
    age:20,
    company:"google",
    contact:678950368,
    address:"bng",
    hobbies:["swim","play","sing","cooking"],
    laptop : {
        model:230,
        storage:256,
        price:679000
    }

}
let{name,age,company,contact,address,hobbies,laptop}=emp
let{model,storage,price}=laptop
console.log(name)
console.log(age)
console.log(company)
console.log(contact)
console.log(address)
console.log(hobbies.length-1)
console.log(model)
console.log(storage)
console.log(price)

