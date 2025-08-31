import jwt from "jsonwebtoken";


export const authentication = (req, res, next) => {

  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Token not found" });
  }

  const token = authHeader.split(" ")[1]; 

  try {
  
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    // Attach full payload to req.user (id, role, email)
    req.user = {
      id: decodedToken.userId,
      role: decodedToken.role,
      email: decodedToken.email
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export const studentOnly = (req, res, next) => {
  if (req.user.role !== "student") {
    return res.status(403).json({ message: "Access denied: Student only" });
  }
  next();
};



export const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }
  next();
};
