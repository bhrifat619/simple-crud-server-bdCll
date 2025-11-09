import express from 'express';
// const express = require("express")
import { 
    getusers,
    getSingleUser,
    addUser,
    editUser,
    removeUser
 } from './user.controller.js';

const router = express.Router();

router.get("/",getusers);
router.get(":id",getSingleUser)
router.post("/",addUser)
router.put("/:id",editUser)
router.delete("/:id",removeUser)

export default router;