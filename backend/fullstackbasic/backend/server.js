// const express=require("express.js")
import express from 'express'
const app=express()

// app.get('/',(req,res)=>{
//     res.send('Server is ready')
// })

const port= process.env.PORT || 3000; // if process.env has specified port then use that otherwsie hardcoded 3000

app.listen(port,()=>{
    console.log(`Serve at http://localhost:${port}`)
})

app.get('/api/jokes',(req,res)=>{
        const jokes = [
        {
            id: 1,
            title: "Programmer's Life",
            content: "Why do programmers prefer dark mode? Because light attracts bugs!"
        },
        {
            id: 2,
            title: "The Computer",
            content: "Why did the computer go to the doctor? Because it had a virus!"
        },
        {
            id: 3,
            title: "JavaScript",
            content: "Why was JavaScript sad? Because it didn't know how to express itself!"
        },
        {
            id: 4,
            title: "The Keyboard",
            content: "Why did the keyboard break up with the mouse? It felt they weren't clicking anymore!"
        },
        {
            id: 5,
            title: "The Developer",
            content: "Why do developers hate nature? Too many bugs!"
        }
    ]

    res.send(jokes);

})
