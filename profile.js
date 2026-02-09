// Profile page functionality

// Load user profile
function loadProfile() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  
  if (!currentUser.email) {
    window.location.href = 'login.html';
    return;
  }
  
  // Get full user data
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === currentUser.email);
  
  if (!user) {
    window.location.href = 'login.html';
    return;
  }
  
  // Populate form fields
  document.getElementById('profileName').value = user.name || '';
  document.getElementById('profileEmail').value = user.email || '';
  document.getElementById('profileAbout').value = user.profile?.about || '';
  document.getElementById('profileSkills').value = user.profile?.skills || '';
  document.getElementById('profileLinkedIn').value = user.profile?.linkedin || '';
  document.getElementById('profileGitHub').value = user.profile?.github || '';
  
  // Load profile photo if exists
  if (user.profile?.photo) {
    document.getElementById('previewPhoto').src = user.profile.photo;
  }
}

// Preview profile photo
function previewProfilePhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById('previewPhoto').src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// Handle profile update
function handleProfileUpdate(event) {
  event.preventDefault();
  
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  
  if (!currentUser.email) {
    alert('Please login first!');
    window.location.href = 'login.html';
    return;
  }
  
  // Get all users
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const userIndex = users.findIndex(u => u.email === currentUser.email);
  
  if (userIndex === -1) {
    alert('User not found!');
    return;
  }
  
  // Update user data
  users[userIndex].name = document.getElementById('profileName').value;
  users[userIndex].profile = {
    about: document.getElementById('profileAbout').value,
    skills: document.getElementById('profileSkills').value,
    linkedin: document.getElementById('profileLinkedIn').value,
    github: document.getElementById('profileGitHub').value,
    photo: document.getElementById('previewPhoto').src
  };
  
  // Save back to localStorage
  localStorage.setItem('users', JSON.stringify(users));
  
  // Update current user name if changed
  currentUser.name = users[userIndex].name;
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  
  alert('Profile updated successfully!');
}

// Run on page load
document.addEventListener('DOMContentLoaded', function() {
  loadProfile();
});
