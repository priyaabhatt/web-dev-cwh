//async

console.log ("func0 is returned")

const a= async function func1() {
    setTimeout(() => {
        console.log("func1 is returned")
    }, 5000)
}

const d = await a
console.log (d)

// const result2 = await func1()


console.log ("func2 is returned")
