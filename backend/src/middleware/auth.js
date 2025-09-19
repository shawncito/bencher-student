const supabaseAdmin = require('../config/supabase');

const authenticateStudent = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ error: 'Authorization header missing' });
    }

    const token = authHeader.startsWith('Bearer ') 
      ? authHeader.substring(7) 
      : authHeader;

    if (!token) {
      return res.status(401).json({ error: 'Token missing' });
    }

    console.log('Authenticating student token...');

    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);

    if (error) {
      console.error('Student authentication error:', error);
      return res.status(401).json({ error: 'Invalid token' });
    }

    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    // Verificar que el usuario tenga rol de estudiante
    const userRole = user.user_metadata?.role;
    if (userRole && userRole !== 'student') {
      console.log('Access denied: user is not student');
      return res.status(403).json({ error: 'Access denied: Student role required' });
    }

    console.log('Student authenticated:', user.id);
    
    req.user = user;
    next();
  } catch (error) {
    console.error('Student authentication middleware error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  authenticateStudent
};
