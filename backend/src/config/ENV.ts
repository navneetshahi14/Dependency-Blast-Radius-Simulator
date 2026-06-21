import dotenv from 'dotenv'
dotenv.config({quiet:true})

export default {
    PORT: process.env.PORT,
    DATABASE_URL:process.env.DATABASE_URL
}