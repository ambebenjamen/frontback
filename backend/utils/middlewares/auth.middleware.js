const getToken = (req) => {
    // Try both req.header(name) and req.headers for compatibility
    const authorization = (typeof req.header === 'function' && req.header('Authorization')) || req.headers && (req.headers.authorization || req.headers['authorization']);
    if (authorization) {
        return authorization.split(' ')[1];
    }
    return null;
};


const isLoggedIn = async (req, res, next) => {
    try {
        const token = getToken(req);
        if (!token) {
            return res.status(401).json({
                error: true,
                status: 401,
                message: 'Access denied. No token provided.'
            });
        }

        const verify = verifyToken(token);
        if (!verify) {
            return res.status(401).json({
                error: true,
                status: 401,
                message: 'please login first'
            });
        }

        const id = verify.id;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                error: true,
                status: 404,
                message: 'please register first'
            });
        }

        req.auth = {
            _id: user._id,
            email: user.email,
            name: user.name
        };

        next();
    } catch (error) {
        return res.status(500).json({
            error: true,
            status: 500,
            message: 'Internal Server Error'
        });
    }
};

module.exports = {
    isLoggedIn
};