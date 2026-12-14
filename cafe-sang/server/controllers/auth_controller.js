const AppError = require("../errors/cafesang_error")
const AuthModel = require("../models/auth_model")
const bcrypt = require("bcrypt")
const Joi = require("joi")
const crypto = require("crypto")
const jwt = require("jsonwebtoken")
const secretKey = "12345"



const registerSchema = Joi.object({
    name: Joi.string().min(3).max(100).required(),
    phone: Joi.string().trim().pattern(/^09\d{9}$/).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).max(100).required(),
    confirmPassword: Joi.string().required()
});

const loginSchema = Joi.object({
    identifier: Joi.string().required(),
    password:Joi.string().min(8).max(100).required()
})

const updateSchema = Joi.object({
      phone: Joi.string().trim().pattern(/^09\d{9}$/).required(),
    password:Joi.string().min(8).max(100).required(),
     confirmPassword: Joi.string().required()
})


const validate = (schema, data)=> schema.validate(data)



const generatRefreshToken = async(user)=>{
    if (!secretKey) {
        throw new Error("JWT_SECRET is not configured")
    }

    const accessToken = jwt.sign({
        id:user._id.toString(),
        phone:user.phone,
        email:user.email
    },secretKey,{expiresIn:"1h"})


    const refreshToken = crypto.randomBytes(32).toString('hex')
    const hashRefreshToken = await bcrypt.hash(refreshToken, 10)

    const update = await AuthModel.updateRefreshToken(user._id.toString(),hashRefreshToken)

    if (!update) {
        throw new Error("Faild to save refresh token")
    }

    return {accessToken,refreshToken}
}



const getAll = async(req,res,next)=>{
    try {
        const auth = await AuthModel.getAll()
        const users = await auth.map(user=>({
            id:user._id.toString(),
            name:user.name,
            phone:user.phone,
            email:user.email,
            role:user.role,
            creatAt:user.creatAt
        }))

        res.json(users)
    } catch (error) {
        return next(error);
    }
}



const register = async(req, res, next) => {

    const {name,email,password,confirmPassword} = req.body;

    // دریافت شماره از هر دو نام
    const phone = req.body.phone || req.body.mobile;

    const data = {name,phone,email,password,confirmPassword};

    const { error } = validate(registerSchema, data);

    if (error) {
        return next(new AppError(error.details[0].message,400,"VALIDATION_ERR"));
    }

    try {
        if (password !== confirmPassword) {
            return next(new AppError("Password must be confirm", 400,"PASSWORD_MUST_BE_CONFIRM"));
        }

        const exitEmail = await AuthModel.getByEmail(email);

        if (exitEmail) {
            return next(new AppError("This email was register",409,"EMAIL_WAS_REGISTER"));
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const result = await AuthModel.addInfo(name,phone,email,hashPassword);

        if (!result) {
            throw new AppError("Err in save information",400,"ERR_IN_SAVE_INFORMATION");
        }

        const user = await AuthModel.getByEmail(email);

        if (!user) {
            throw new AppError("Err in email",401,"ERR_IN_EMAIL");
        }

        const tokens = await generatRefreshToken(user);

        return res.status(201).json({
            message: "Register",
            tokens
});

    } catch (error) {
        return next(error);
    }
};



const login = async(req,res,next)=>{

    const {identifier,password,} = req.body

    const {error} = validate(loginSchema,req.body)

    if (error) {
        return next(new AppError(error.details[0].message,400,"VALIDATION_ERR"))
    }


    try {

        const isEmail = Joi.string().email().validate(identifier).error === undefined

        const user = isEmail 
        ? await AuthModel.getByEmail(identifier)
        : await AuthModel.getByName(identifier)


        if (!user) {
            throw new AppError("Err in email or username or password",401,"ERR_IN_EMAIL_OR_USERNAME_OR_PASSWOPRD")
        }

        const isPassword = await bcrypt.compare(password, user.password)

         if (!isPassword) {
            throw new AppError("Err in email or username or password",401,"ERR_IN_EMAIL_OR_USERNAME_OR_PASSWOPRD")
        }

        const tokens = await generatRefreshToken(user)

        return res.status(200).json({
            message:"Login",
            tokens,
            name: user.name

        })
    } catch (error) {
        return next(error);
    }
}


const editPassword = async(req,res,next)=>{

    const {id} = req.params

    const {phone,password,confirmPassword} = req.body

    const {error} = validate(updateSchema,req.body)

    if (error) {
        return next(new AppError(error.details[0].message,400,"VALIDATION_ERR"))
    }

    try {

        if (password !== confirmPassword) {
            return next(new AppError("Password must be confirm",400,"PASSWORD_MUST_BE_CONFIRM"))
        }


        const user = await AuthModel.getByPhone(phone)

        if (!user) {
            return next(new AppError("User not find",404,"USER_NOT_FIND"))
        }


        const hashPassword = await bcrypt.hash(password, 10)
        
        const result = await AuthModel.updateInfo(user._id.toString(),hashPassword)

        if (!result) {
             throw new AppError("Password update faild",401,"PASSWORD_UPDATE_FAILD")
        }

        return res.status(200).json({
            message:"Password updated"
        })

    } catch (error) {
       return next(error);
    }
}


module.exports = {
    getAll,register,login,editPassword
}