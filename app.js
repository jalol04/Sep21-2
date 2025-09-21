// fucntions  = a section of reusable code
// declare code once and use it whenever you want. Call the fucntion to execute that code



// function happyBirthday(username,age ) {
//     console.log(`Happy birthday ${username}`)
//     console.log(`You turned ${age}`)
  
// }
// happyBirthday("James",21)
// happyBirthday("Simon",89)
// happyBirthday("Jason", 26)

function add(x,y){
    return x+y;
}

function subtract(x,y){
    return x-y;
}
function multiply(x,y){
    return x*y;
}
function divide(x,y){
    return x/y;
}

// console.log(add(4,10))
// console.log(subtract(4,10))
// console.log(multiply(4,10))
// console.log(divide(4,10))


function isEven(){
    let number = window.prompt("Enter a number")
    if(number%2===0){
        console.log("The number is EVEN!")
    }
    else{
        console.log("The number is ODD")
    }
}


function isValidEmail(email){
    return email.includes("@") ?  true:  false;
}
console.log(isValidEmail("james@gmail.com"))
console.log(isValidEmail("elongmail.com"))
console.log(isValidEmail("simon@gmail.com"))



