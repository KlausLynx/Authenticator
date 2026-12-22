require('dotenv').config();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({email: normalizedEmail});

        if(existingUser) {
            return res.status(400).json({ message: "An account with this email already exists" });
        }

        const hashedPassword =  await bcrypt.hash(password, 10);

        await User.create({
            name, 
            email: normalizedEmail,
            password: hashedPassword
        })

        return res.status(201).json({message: "Account created successfully"})

    } catch (err) {
        console.error("Registration error:", err);

        if (err.code === 11000) {
            return res.status(409).json({
                message: "An account with this email already exists"
            });
        }

        return res.status(500).json({
            message: "Something went wrong during registration"
        });
    }
}

const login = async (req, res) => {
    try {
        const {email, password}= req.body

        if (!email || !password) {
            return res.status(400).json({message: "Email and password are required"})
        }

        const normalizedEmail = email.trim().toLowerCase();
        
        const user = await User.findOne({ email: normalizedEmail });

        if(!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                message: "Your account has been disabled"
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if(!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign({
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
        )

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        console.error("Login error:", err);

        return res.status(500).json({
            message: "Something went wrong during login"
        });
    }
}

module.exports = { register, login }
