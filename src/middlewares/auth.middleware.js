
import jwt from "jsonwebtoken"

 const authMiddleware = async (req,res,next)=>{
    const token = req.cookies.token
    if(!token){
        return res.status(400).json({
            message:"token not found "
        })
    }
    
    try {
        const decoded =  jwt.verify(token,process.env.JWT_SECRET)

        req.user = decoded

        next();
    } catch (err) {
        return res.status(500).json({
            message:"internal server error ",err
        })
        
    }
}
export default authMiddleware