const { ObjectId } = require("mongodb")
const connectMongo = require("../config/mongo_config")
const AppError = require("../errors/cafesang_error")


class AuthModel {
    getAll = async()=>{
        try {
            const db = await connectMongo()
            const collection = db.collection("sang")
            const result = await collection.find({}).toArray()
            return result
        } catch (error) {
            console.log("getAll: ",error)
            throw new AppError("Err in modal",500,"ERR_IN_MODEL")
        }
    }


    getById = async(id)=>{
        try {
            const db = await connectMongo()
            const collection = db.collection("sang")
            const result = await collection.findOne({_id:new ObjectId(id)})
            return result
        } catch (error) {
            console.log("getById: ",error)
            throw new AppError("Err in modal",500,"ERR_IN_MODEL")
        }
    }


    getByName = async(name)=>{
        try {
            const db = await connectMongo()
            const collection = db.collection("sang")
            const result = await collection.findOne({name})
            return result
        } catch (error) {
            console.log("getName: ",error)
            throw new AppError("Err in modal",500,"ERR_IN_MODEL")
        }
    }

    getByPhone = async(phone)=>{
        try {
            const db = await connectMongo()
            const collection = db.collection("sang")
            const result = await collection.findOne({phone})
            return result
        } catch (error) {
            console.log("getByPhone: ",error)
            throw new AppError("Err in modal",500,"ERR_IN_MODEL")
        }
    }

    getByEmail = async(email)=>{
        try {
            const db = await connectMongo()
            const collection = db.collection("sang")
            const result = await collection.findOne({email})
            return result
        } catch (error) {
            console.log("getEmail: ",error)
            throw new AppError("Err in modal",500,"ERR_IN_MODEL")
        }
    }


        getByRefreshToken = async(refreshToken)=>{
        try {
            const db = await connectMongo()
            const collection = db.collection("sang")
            const result = await collection.findOne({refreshToken})
            return result
        } catch (error) {
            console.log("getByRefreshToken: ",error)
            throw new AppError("Err in modal",500,"ERR_IN_MODEL")
        }
    }



    addInfo = async(name,phone,email,password)=>{
        try {
            const db = await connectMongo()
            const collection = db.collection("sang")
            const result = await collection.insertOne({name,phone,email,password,refreshToken:null,role:"user",creatAt:new Date()})
            return result
        } catch (error) {
            console.log("addInfo: ",error)
            throw new AppError("Err in modal",500,"ERR_IN_MODEL")
        }
    }


    updateRefreshToken = async(userid,refreshToken)=>{
         try {
            const db = await connectMongo()
            const collection = db.collection("sang")
            const result = await collection.updateOne(
                {_id:new ObjectId(userid)},
                {$set:{refreshToken:refreshToken}}
            )
            return result.matchedCount > 0;
        } catch (error) {
            console.log("updateRefreshToken: ",error)
            throw new AppError("Err in updateRefreshToken",500,"ERR_IN_MODEL")
        }
    }




    updateInfo = async(id,password)=>{
        try {
            const db = await connectMongo()
            const collection = db.collection("sang")
            const updateData = {}


            if (password !== undefined) {
                updateData.password = password
            }
            const result = await collection.updateOne(
                {_id:new ObjectId(id)},
                {$set: {password,updateAt:new Date()}}
            )

            return result.matchedCount > 0
        } catch (error) {
            console.log("updateInfo: ",error)
            throw new Error("Error in updateInfo",500,"ERR_IN_MODEL")
        }
    }
}

module.exports = new AuthModel()