import express from 'express'
import mongoose from 'mongoose'
import router from './routes/postRoutes.js'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const port = process.env.PORT || 3000


app.use(express.json())
app.use('/api',router)

mongoose.connect(process.env.MONGOURL)
.then(() => {
    console.log('connected to mongodb')
}).catch((err) => console.error('error conneting to mongodb', err))



app.listen(port, () => {
    console.log(`server started at port ${port}`)
})


app.get('/', (req,res) => {
    res.send("inventory API is running")
})

app.get('/health', (req,res) => {
    res.status(200).json({message:"Server is in good health"})
})

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});