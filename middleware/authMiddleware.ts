
import { UserRole } from '../../types';

// Secret for JWT signing - use environment variable in production
const JWT_SECRET = process.env.JWT_SECRET || "elifarms-enterprise-secret-2025";

export const authenticate = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Simulated JWT verification logic matching apiService
    const [header, body, signature] = token.split('.');
    const expectedSignature = btoa(JWT_SECRET + header + body);
    
    if (signature !== expectedSignature) {
      throw new Error("Invalid signature");
    }

    const payload = JSON.parse(atob(body));
    
    if (payload.exp < Date.now()) {
      return res.status(401).json({ error: "Token expired" });
    }

    req.user = payload; 
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};

export const authorize = (roles: UserRole[]) => {
  return (req: any, res: any, next: any) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Access denied. Insufficient permissions." });
    }
    next();
  };
};
