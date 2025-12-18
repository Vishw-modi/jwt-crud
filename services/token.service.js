import jwt from jsonwebtoken;

function generateToken(payload) {
    return jwt.sign(payload, SECRET, {expiresIn: EXPIRESIN})
}

function verifyToken(token){
    return jwt.verify(token,SECRET)
}

module.exports = {generateToken, verifyToken}

