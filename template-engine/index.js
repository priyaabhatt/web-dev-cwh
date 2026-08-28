//featch some data using ejs.co

const express = require('express');
const path = require("path")
const app = express()
const port = 3000
app.set('view engine', 'ejs');

app.get('/', (req, res) => {

    //database data is fetched -> fetch how many users enrolled in our product
    //use ejs.co for template engines

    let users = ["priya", "aman", "dhoni", "virat"]

    res.render("index", {users: users})
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})