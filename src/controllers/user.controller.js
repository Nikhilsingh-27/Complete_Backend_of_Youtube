
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from "../utils/ApiError.js"
import {User} from "../models/user.model.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/ApiResponse.js"

const registerUser=asyncHandler( async(req,res)=>{
    //get user details from frontend
    //validation - not empty
    //check if user already exist : username , email
    //check fro images , check for avatar
    //upload them to cloudinary

    //create user object - create entry in db

    //remove password and refresh token field from response
    //check for user creation
    //return res

    const {fullname,email,username,password} = req.body
    

    //validation - not empty
    // if(fullname===""){
    //     throw new ApiError(400,"fullname if required")
    // }
    if(
        [fullname,email,username,password].some((field)=>field?.trim()==="")
    ){
        throw new ApiError(400,"All field are required")
    }

    //check if user already exist : username , email
    const existedUser=await User.findOne({
        $or:[{username},{email}]
    })
    if(existedUser){
        throw new ApiError(409,"User with email or username already exist")
    }

    
    console.log(req.files);
    const avatarLocalPath=req.files?.avatar[0]?.path;
    const coverImageLocalPath=req.files?.coverImage[0]?.path;

    if(!avatarLocalPath){
        throw new ApiError(400,"Avatar file is required")
    }

    const avatar=await uploadOnCloudinary(avatarLocalPath)
    const coverImage=await uploadOnCloudinary(coverImageLocalPath)

    if(!avatar){
        throw new ApiError(400,"Avatar file is required")
    }

    //create user object - create entry in db
    const user=await User.create({
        fullname,
        avatar:avatar.url,
        coverImage:coverImage?.url || "",
        email,
        password,
        username:username.toLowerCase()
    })

    const createUser=await User.findById(user._id).select(
        "-password -refreshToken"
    )
    if(!createUser){
        throw new ApiError(500,"Something went wrong while registering a User")
    }


    return res.status(201).json(
        new ApiResponse(200,createUser,"User registered Successfully")
    )
} )

export {registerUser}