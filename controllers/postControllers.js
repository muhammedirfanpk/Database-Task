import post from "../models/post.js";


export const getPost =  async(req,res) => {
    try {
        const posts = await post.find()
        res.json(posts)
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}

export const addPost =  async(req,res) => {
    const {title,content} = req.body
    try {
        if(!title || !content){
            return res.status(400).json({error:"All fields are required"})
        }

        const existingPost = await post.findOne({title})
        if(existingPost){
            return res.status(400).json({error:"post already exists"})
        }

        const newPost = await post.create({title,content})
        res.status(201).json({message:"post created successfully",newPost})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
}



export const deletePost = async(req,res) => {
    const id = req.params.id
    try {
        await post.findByIdAndDelete(id)
        res.json({message:"Post deleted successfully"})
    } catch (error) {
       res.json({error:error.message}) 
    }
}

export const updatePost = async(req,res) => {
    const id = req.params.id
    try {
        const updatedPost = await post.findByIdAndUpdate(id,req.body,{new:true})
        res.json(updatedPost) 
    } catch (error) {
        res.status(400).json({error:error.message})
    }

}