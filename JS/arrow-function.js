const chai = function(){
    let username = "lekhraj"
    console.log(this);
}

// chai()
function chai1 (){
    let username = "lekhraj"
    console.log(this);
}

// chai()

const chai2 = () =>{
    let username = "lekhraj"
    console.log(this);
}

// chai2()


const addTwo = (num1, num2) => {
    return num1 + num2
}
const addTwo1 = (num1, num2) =>  num1 + num2
const addTwo2 = (num1, num2) =>  (num1 + num2)

const addTwo3 = (num1, num2) =>  ({username: "lekhraj"})

console.log(addTwo3(3,4))

