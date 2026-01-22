
const  config = require('../config');
const JWT_SECRET = config.secret_key
var jwt = require('jsonwebtoken');
const fetchuser = (req,res,next) =>{
// get hte user from the jwt token  and add id to request object
const token = req.header('auth-token');
if(!token){
    res.status(401).send({error:'Please authenticate useing a valid token'});
}
try {
    const data = jwt.verify(token,JWT_SECRET)
    req.user = data.user ;
    next();
} catch (error) {
    res.status(401).send({error:'Please authenticate useing a valid token'});
}
}
module.exports = fetchuser;
