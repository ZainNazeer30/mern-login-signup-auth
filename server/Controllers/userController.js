import { generateToken } from "../Middelwares/auth.js"
import User from "../Model/db.js"
import bcrypt from "bcrypt"

export const signupUser = async(req, res)=> {
    const {name, email, password} = req.body
    try {
        if(!name || !email || !password){
            return res.status(400).json({
                message: 'all fields are required'
            })
        }
        if(password.length < 6){
            return res.status(400).json({
                message: 'password must be 6 character'
            })
        }
        const user = await User.findOne({email})
        if(user){
            return res.status(400).json({
                message: 'user already exsist'
            })
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        })
        if(newUser){
            const token = generateToken(newUser._id, res)
            await newUser.save();
            res.status(201).json({
                message: 'user created successfulyy'
                // _id: newUser._id,
                // name: newUser.name,
                // email: newUser.email,
                // token
            })
        } else {
            res.status(400).json({message: 'invaild user data'})
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'server error'
        })
    }
}

export const loginUser = async(req, res) =>{
    const {email, password} = req.body
    try {
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                message: 'invalid user'
            })
        }
        const isCorrectPassword = await bcrypt.compare(password, user.password)
        if(!isCorrectPassword){
            return res.status(400).json({
                message: 'invalid password'
            })
        }
        const token = generateToken(user._id, res)
        res.status(201).json({
            message: 'user login successfully'
            
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: 'internal server error'
        })
    }
}