const express = require('express');
const app = express()
const port = 3000

app.use(express.static('public')); //add this so you can fetch any file in repo using slash

app.use(express.json)
app.use(express.urlencoded({extended: true}))
//routes or pages in new slash tabs
app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.post('/about', (req, res) => {
    console.log(req.body)
  res.send('this is a post req')
})
app.delete('/about', (req, res) => {
  res.send('this is a delete req')
})
app.put('/about', (req, res) => {
  res.send('this is a put req')
})

//use this for watch node --watch index.js

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})

