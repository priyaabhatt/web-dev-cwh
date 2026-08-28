// const waitfor5 = new Promise((resolve, reject) => {
//     setTimeout(()=>{
//         resolve ("hello")
//     }, 5000)
// })


// console.log ('start')

//     waitfor5.then((value)=>{
//         console.log (value)
//     })

// waitfor5.catch ((error)=>{
//     console.log ("error:", error)
// })
// console.log ('end')


//problem 2

doTask1(function (result1) {
  doTask2(result1, function (result2) {
    doTask3(result2, function (result3) {
      console.log("All tasks done");
    });
  });
});

doTask1() //returning promise
.then(result1 =>doTask2(result1))
.then(result2 =>doTask3(result2))
.then(result3 => {
    console.log ('all tasks done:', result3)
})