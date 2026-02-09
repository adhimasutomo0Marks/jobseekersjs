// Authentication functions

// Check if user is logged in
function checkAuth() {
  const currentUser = localStorage.getItem('currentUser');
  const currentPage = window.location.pathname.split('/').pop();
  
  // If not logged in and not on login/register page, redirect to login
  if (!currentUser && currentPage !== 'login.html' && currentPage !== 'register.html') {
    window.location.href = 'login.html';
  }
  
  // If logged in and on login/register page, redirect to home
  if (currentUser && (currentPage === 'login.html' || currentPage === 'register.html')) {
    window.location.href = 'home.html';
  }
  
  return currentUser;
}

// Handle login
function handleLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  
  // Get users from localStorage
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  // Find user
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // Store current user
    localStorage.setItem('currentUser', JSON.stringify({
      email: user.email,
      name: user.name,
      isAdmin: user.isAdmin || false
    }));
    
    alert('Login successful!');
    window.location.href = 'home.html';
  } else {
    alert('Invalid email or password!');
  }
}

// Handle registration
function handleRegister(event) {
  event.preventDefault();
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  
  // Validate password match
  if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }
  
  // Get existing users
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  // Check if user already exists
  if (users.find(u => u.email === email)) {
    alert('User with this email already exists!');
    return;
  }
  
  // Add new user
  users.push({
    name,
    email,
    password,
    isAdmin: false,
    profile: {
      about: '',
      skills: '',
      linkedin: '',
      github: '',
      photo: ''
    }
  });
  
  localStorage.setItem('users', JSON.stringify(users));
  
  alert('Registration successful! Please login.');
  window.location.href = 'login.html';
}

// Handle logout
function handleLogout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
  }
}

// Initialize demo data on first run
function initializeDemoData() {
  // Check if already initialized
  if (localStorage.getItem('dataInitialized')) {
    return;
  }
  
  // Create demo admin user
  const users = [
    {
      name: 'Admin User',
      email: 'admin@jobseekers.com',
      password: 'admin123',
      isAdmin: true,
      profile: {
        about: 'System Administrator',
        skills: 'Management, HR, Recruitment',
        linkedin: '',
        github: '',
        photo: ''
      }
    },
    {
      name: 'John Doe',
      email: 'user@jobseekers.com',
      password: 'user123',
      isAdmin: false,
      profile: {
        about: 'Software Developer',
        skills: 'JavaScript, React, Node.js',
        linkedin: '',
        github: '',
        photo: ''
      }
    }
  ];
  
  localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('dataInitialized', 'true');
  
  console.log('Demo data initialized!');
  console.log('Admin login: admin@jobseekers.com / admin123');
  console.log('User login: user@jobseekers.com / user123');
}

// Run on page load
document.addEventListener('DOMContentLoaded', function() {
  initializeDemoData();
  checkAuth();
});
