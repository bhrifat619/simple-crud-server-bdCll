import * as userService from "./user.service.js";

export const getusers = async (req,res) => {
    const result = await userService.getAllUsers();
    res.send(result);
}

export const getSingleUser = async (req,res) =>{
    const result  = await userService.getUserById(req.params.id);
    res.send(result)
}

export const addUser = async (req,res) =>{
    const result = await userService.createUser(req.body);
    res.send(result)
}

export const editUser = async (req,res) =>{
    const result =await userService.updateUser(req.params.id, req.body)
    res.send(result);
}

export const removeUser = async (req,res) =>{
    const result =await userService.deleteUser(req.params.id);
    res.send(result)
};
