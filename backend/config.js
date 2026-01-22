require('dotenv').config();

module.exports = {
    db_port : process.env.PORT , 
    secret_key : process.env.JWTAUTHSECRET
}