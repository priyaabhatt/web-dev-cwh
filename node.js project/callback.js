const fun1 = ()=>{
    console.log("i am fun1")
}

const callFunctionAfterGree = (thefunction)=>{
    console.log("good morning")
    thefunction()
}

callFunctionAfterGree (fun1)