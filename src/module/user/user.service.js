import { ObjectId } from "mongodb";
import { usersCollection } from "./user.model.js"


export const getAllUsers = async () =>{
    return await usersCollection.find().toArray();
}

export const getUserById = async (id) =>{
    return await usersCollection.findOne({_id: new ObjectId(id)});
}

export const createUser = async (userData) =>{
    return await usersCollection.insertOne(userData);
};

export const updateUser = async (id,data) =>{
    const filter = {_id:new ObjectId(id)};
    const updateDoc = {
        $set:{
            name: data.name,
            email:data.email
        }
    }
    const options = {upsert:true};
    return await usersCollection.updateOne(filter,updateDoc,options);
};

export const deleteUser = async (id) =>{
    return await usersCollection.deleteOne({_id:new ObjectId(id)})
};
