const option = prompt("chose one option that you wanna caculate\nsum kun jek minus\n :")
if (option === "sum" ){
     let d = Number(prompt("enter the first number: "))
     let e = Number(prompt("enter the Secound number: "))
     sum(d, e)
} else if (option === "kun"){
    let d = Number(prompt("enter the first number: "))
     let e = Number(prompt("enter the Secound number: "))
     kun(d, e)
} else if (option === "jek"){
    let d = Number(prompt("enter the first number: "))
     let e = Number(prompt("enter the Secound number: "))
     jek(d, e)
} else if (option === "minus"){
    let d = Number(prompt("enter the first number: "))
     let e = Number(prompt("enter the Secound number: "))
     minus(d, e)
} else {
    console.log("dont has this option please try agian ")
}
 let run = true;
 while(run){
     const option = prompt("do you wanna caculate more please chose option agian\n sum kun jek minus quit a:")
    if (option === "quit"){
        run = false
        console.log("please go away from me cuz you dont need me i'm not perfect")
    } else if (option === "sum"){
    let d = Number(prompt("enter the first number: "))
     let e = Number(prompt("enter the Secound number: "))
     sum(d, e)
    }  else if (option === "kun"){
    let d = Number(prompt("enter the first number: "))
     let e = Number(prompt("enter the Secound number: "))
     kun(d, e)
    } else if (option === "jek"){
    let d = Number(prompt("enter the first number: "))
     let e = Number(prompt("enter the Secound number: "))
     jek(d, e)
     } else if (option === "minus"){
    let d = Number(prompt("enter the first number: "))
     let e = Number(prompt("enter the Secound number: "))
     minus(d, e)
} else {
    console.log("dont has this option please try agian ")
} }
function sum(a, b){
    const result = `this is a result that you caculate: ${a + b} `
    console.log(result)
}
function kun(a, b){
    const result = `this is a result that you caculate: ${a * b} `
    console.log(result)
}
function jek(a, b){
    const result = `this is a result that you caculate: ${a / b} `
    console.log(result)
}
function minus(a, b){
    const result = `this is a result that you caculate: ${a - b} `
    console.log(result)
}








