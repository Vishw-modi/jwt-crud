import express from express
import jwt from jsonwebtoken

const app = express()
app.use(express.json())

const SECRET = "secret-key"

app.post("/login", (req,res) =>{
    const user = req.body
    const token = jwt.sign(user,SECRET, {expiresIn: "1h"})
    res.json({token})
})

function middlewareUser(req,res,next) {
    const authHeader = req.headers.authorization

    if(!authHeader){
        return res.status(401).json({error: "Token not found"})
    }

    const token = authHeader.split(" ")[1]

    try {
        
        const decoded = jwt.verify(token, SECRET)
        console.log("Decoded Token}", decoded);
        req.user = decoded
        next()
    } catch (error) {
        console.log("some invalid token error occured", error.message);
        res.status(401).json({error: "invalid token"})
        
    }
}