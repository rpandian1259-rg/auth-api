const jwt = require("jsonwebtoken");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

//userRegister function
const userRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body;



        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        //existing user
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email Already exists"
            })
        }

        //password hashing
        const hashPassword = await bcrypt.hash(password, 10);

        //user creating
        const user = await User.create({
            name,
            email,
            password: hashPassword,
            role: "user"
        })

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server error",
            error: error.message
        });

    }
}
//=======================================
//userLogin function
//=======================================

const userLogin = async (req, res) => {
    try {
            const {email,password}=req.body;

            //check validation
            if(!email || !password){
                return res.status(400).json({
                    success:false,
                    message:"Email and password are required"
                });
            }
 
            //find user
            const user = await User.findOne({email});

            if(!user){
                return res.status(404).json({
                    success:false,
                    message:"Invalid email or password"
                });
            }

            //password compare
            const isPasswordMatch = await bcrypt.compare(password,user.password)

            //check password
            if(!isPasswordMatch){
                return res.status(401).json({
                    success:false,
                    message:"Invalid email or Password"
                });
            }
            
            //jwt toke creat 
            const accessToken = jwt.sign(
                {userId:user._id,
                role:user.role
                },
                process.env.JWT_SECRET,
                {expiresIn:process.env.JWT_EXPIRES_IN || "15m"}
            )

            //response 
            return res.status(200).json({
                success:true,
                message:"Login Successful",accessToken
            })
            

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",

        });
    }
}

module.exports = { userRegister, userLogin };