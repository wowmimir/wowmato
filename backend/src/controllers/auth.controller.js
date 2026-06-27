import userModel from '../models/user.model.js'
import foodPartnerModel from '../models/foodpartner.model.js'

import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'


const registerUser = async (req, res) => {
    const { name, email, password } = req.body

    const userexists = await userModel.findOne({ email })

    if (userexists) {
        return res.status(400).json('user already exists')
    }

    const hashed = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        name, email, password: hashed
    })

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET ,{ expiresIn: '1d' })

    res.cookie('userToken', token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })

}

const loginUser = async (req, res) => {
    const { email, password } = req.body

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json('user does not exist')
    }

    const hashed = await bcrypt.compare(password, user.password)

    if (!hashed) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' })

    res.cookie('userToken', token)

    res.status(201).json({
        message: "User logged in successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })

}

const logoutUser = (req, res) => {

    res.clearCookie("userToken");
    res.status(200).json({
        message: "User logged out successfully"
    });
}

async function registerFoodPartner(req, res) {

    const { name, email, password, phone, address, contactName } = req.body;

    const isAccountAlreadyExists = await foodPartnerModel.findOne({
        email
    })

    if (isAccountAlreadyExists) {
        return res.status(400).json({
            message: "Food partner account already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodPartner = await foodPartnerModel.create({
        name,
        email,
        password: hashedPassword,
        phone,
        address,
        contactName
    })

    const token = jwt.sign({
        id: foodPartner._id,
    }, process.env.JWT_SECRET)

    res.cookie("partnerToken", token)

    res.status(201).json({
        message: "Food partner registered successfully",
        foodPartner: {
            _id: foodPartner._id,
            email: foodPartner.email,
            name: foodPartner.name,
            address: foodPartner.address,
            contactName: foodPartner.contactName,
            phone: foodPartner.phone
        }
    })

}

async function loginFoodPartner(req, res) {

    const { email, password } = req.body;

    const foodPartner = await foodPartnerModel.findOne({
        email
    })

    if (!foodPartner) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign({
        id: foodPartner._id,
    }, process.env.JWT_SECRET)

    res.cookie("partnerToken", token)

    res.status(200).json({
        message: "Food partner logged in successfully",
        foodPartner: {
            _id: foodPartner._id,
            email: foodPartner.email,
            name: foodPartner.name
        }
    })
}

function logoutFoodPartner(req, res) {
    res.clearCookie("partnerToken");
    res.status(200).json({
        message: "Food partner logged out successfully"
    });
}


export {
    registerUser, loginUser,logoutUser, registerFoodPartner,loginFoodPartner,logoutFoodPartner
}