const express = require('express');
const supabaseAdmin = require('../config/supabase');

const router = express.Router();

// Registro público para estudiantes
router.post('/signup', async (req, res) => {
  try {
    const { email, password, full_name } = req.body;
    
    if (!email || !password || !full_name) {
      return res.status(400).json({ error: 'Email, password and full name are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    console.log('Student signup attempt:', email);

    // Crear usuario estudiante en Supabase
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      user_metadata: {
        role: 'student',
        full_name: full_name,
        created_at: new Date().toISOString()
      },
      email_confirm: true // Auto-confirmado para desarrollo
    });

    if (error) {
      console.error('Student signup error:', error);
      if (error.message.includes('User already registered')) {
        return res.status(400).json({ error: 'User already exists' });
      }
      return res.status(400).json({ error: error.message });
    }

    console.log('Student created successfully:', data.user.id);

    res.status(201).json({
      message: 'Student account created successfully and ready to sign in.',
      user: {
        id: data.user.id,
        email: data.user.email,
        full_name: data.user.user_metadata.full_name,
        email_confirmed_at: data.user.email_confirmed_at
      }
    });
  } catch (error) {
    console.error('Error in student signup:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Login para estudiantes
router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    console.log('Student signin attempt:', email);

    // Intentar login con Supabase
    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      console.error('Student signin error:', error);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verificar que el usuario tenga rol de estudiante
    const userRole = data.user.user_metadata?.role;
    if (userRole && userRole !== 'student') {
      console.log('Access denied: user is not student');
      return res.status(403).json({ error: 'Access denied: Student access only' });
    }

    console.log('Student signin successful for user:', data.user.id);

    res.json({
      message: 'Login successful',
      user: data.user,
      session: data.session
    });
  } catch (error) {
    console.error('Error in student signin:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Cerrar sesión (igual que admin)
router.post('/signout', async (req, res) => {
  try {
    const { access_token } = req.body;
    
    if (!access_token) {
      return res.status(400).json({ error: 'Access token required' });
    }

    console.log('Student signout request');

    const { error } = await supabaseAdmin.auth.admin.signOut(access_token, 'global');

    if (error) {
      console.error('Student signout error:', error);
    }

    res.json({ message: 'Signed out successfully' });
  } catch (error) {
    console.error('Error in student signout:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Verificar sesión (igual que admin)
router.post('/verify', async (req, res) => {
  try {
    const { access_token } = req.body;
    
    if (!access_token) {
      return res.status(400).json({ error: 'Access token required' });
    }

    const { data: { user }, error } = await supabaseAdmin.auth.getUser(access_token);

    if (error) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    res.json({ 
      valid: true,
      user: user
    });
  } catch (error) {
    console.error('Error verifying student token:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

// Alias para compatibilidad con frontend (login -> signin)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    console.log('Student login attempt (via alias):', email);

    // Intentar login con Supabase
    const { data, error } = await supabaseAdmin.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      console.error('Student login error:', error);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verificar que el usuario tenga rol de estudiante
    const userRole = data.user.user_metadata?.role;
    if (userRole && userRole !== 'student') {
      console.log('Access denied: user is not student');
      return res.status(403).json({ error: 'Access denied: Student access only' });
    }

    console.log('Student login successful for user:', data.user.id);

    res.json({
      message: 'Login successful',
      user: data.user,
      session: data.session
    });
  } catch (error) {
    console.error('Error in student login:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

