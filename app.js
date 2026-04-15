const express = require('express')
const app = express()
const port = 3000
const web=require('./routes/web.js')
const dotenv = require('dotenv')
const connectDb = require('./db/connectDb.js')
const cors = require('cors')


app.use(express.json())
 //CORS FIX (COOKIE JWT KE LIYE)
app.use(
  cors({
    origin: "http://localhost:5173", // 👈 React URL
    credentials: true               // 👈 allow cookies
  })
);
dotenv.config()
connectDb()


const cookieParser = require('cookie-parser');
app.use(cookieParser());



//localhost:3000/api/
app.use('/api',web)

app.listen(process.env.PORT, () => {
  console.log(`server start port ${port}`)
})