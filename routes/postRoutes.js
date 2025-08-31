// import express from 'express'
// import { getPost,addPost,deletePost,updatePost, deletePost } from '../controllers/postControllers.js'


// const router = express.Router()


// router.get('/getPost',getPost)
// router.post('/addPost',addPost)
// router.delete('/deletePost/:id',deletePost)
// router.patch('/updatePost/:id',updatePost)



// export default router


import express from 'express'
import { getPost, addPost, deletePost, updatePost } from '../controllers/postControllers.js'

const router = express.Router()

router.get('/getPost', getPost)
router.post('/addPost', addPost)
router.delete('/deletePost/:id', deletePost)
router.patch('/updatePost/:id', updatePost)

export default router
