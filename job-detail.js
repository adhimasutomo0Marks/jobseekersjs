// Job detail page functionality

// Load job details
function loadJobDetails() {
  // Get job ID from URL
  const urlParams = new URLSearchParams(window.location.search);
  const jobId = urlParams.get('id');
  
  if (!jobId) {
    alert('Job not found!');
    window.location.href = 'home.html';
    return;
  }
  
  // Get job data
  const job = getJobById(jobId);
  
  if (!job) {
    alert('Job not found!');
    window.location.href = 'home.html';
    return;
  }
  
  // Populate job details
  document.getElementById('jobTitle').textContent = job.title;
  document.getElementById('jobCompany').textContent = job.company;
  document.getElementById('jobType').textContent = job.type;
  document.getElementById('jobLocation').textContent = job.location;
  document.getElementById('jobDescription').innerHTML = job.description;
  
  // Show admin actions if user is admin
  if (isAdmin()) {
    const adminActions = document.getElementById('adminActions');
    if (adminActions) {
      adminActions.style.display = 'block';
    }
  }
}

// Apply for job
function applyForJob() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  
  if (!currentUser.email) {
    alert('Please login to apply for this job!');
    window.location.href = 'login.html';
    return;
  }
  
  alert(`Application submitted successfully!\n\nWe will contact you at ${currentUser.email}`);
}

// Edit job (admin only)
function editJob() {
  const urlParams = new URLSearchParams(window.location.search);
  const jobId = urlParams.get('id');
  
  if (!jobId) return;
  
  // Redirect to home with edit mode
  window.location.href = `home.html?edit=${jobId}`;
}

// Delete job (admin only)
function deleteJob() {
  if (!confirm('Are you sure you want to delete this job?')) {
    return;
  }
  
  const urlParams = new URLSearchParams(window.location.search);
  const jobId = urlParams.get('id');
  
  if (!jobId) return;
  
  const deleted = deleteJobById(jobId);
  
  if (deleted) {
    alert('Job deleted successfully!');
    window.location.href = 'home.html';
  } else {
    alert('Failed to delete job!');
  }
}

// Run on page load
document.addEventListener('DOMContentLoaded', function() {
  loadJobDetails();
  
  // Check if coming from edit action
  const urlParams = new URLSearchParams(window.location.search);
  const editId = urlParams.get('edit');
  
  if (editId && isAdmin()) {
    // This would open edit modal, but we're on detail page
    // Redirect is handled in editJob() function
  }
});
