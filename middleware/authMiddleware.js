// // middleware/authMiddleware.js

// const jwt = require('jsonwebtoken');

// const aunthenticateToken = (req, res, next) => {
//   const authHeader = req.headers['authorization'];

//   // The token should come like: "Bearer <token>"
//   const token = authHeader && authHeader.split(' ')[1];

//   if (!token) {
//     return res.status(401).json({ message: "Access denied. No token provided." });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     if (decoded.role === 'student') req.student = decoded;
//     else if (decoded.role === 'department') req.department = decoded;
//     else if (decoded.role === 'guard') req.guard = decoded;

//      // now req.student has student info from token
//     next();
//   } catch (err) {
//     return res.status(403).json({ message: "Invalid or expired token." });
//   }
// };

// module.exports = aunthenticateToken;



// middleware/authMiddleware.js

const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Expect: Authorization: Bearer <token>
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 🔥 Universal user object
    req.user = {
      id: decoded.id,
      role: decoded.role
    };

    // 🔥 Role-specific shortcuts (optional)
    if (decoded.role === 'student') req.student = req.user;
    if (decoded.role === 'department') req.department = req.user;
    if (decoded.role === 'guard') req.guard = req.user;
    if (decoded.role === 'admin') req.admin = req.user;

    next();
  } catch (err) {
    return res.status(403).json({ message: 'Invalid or expired token.' });
  }
};

module.exports = authenticateToken;
