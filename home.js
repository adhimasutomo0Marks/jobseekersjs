// Home page functionality

// Load all jobs on page load
function loadJobs() {
  const jobs = getAllJobs();
  const jobsList = document.getElementById('jobsList');
  const jobCount = document.getElementById('jobCount');
  
  if (!jobsList) return;
  
  jobsList.innerHTML = '';
  
  jobs.forEach(job => {
    const jobCard = createJobCard(job);
    jobsList.appendChild(jobCard);
  });
  
  if (jobCount) {
    jobCount.textContent = jobs.length;
  }
  
  // Show admin controls if user is admin
  if (isAdmin()) {
    const adminControls = document.getElementById('adminControls');
    if (adminControls) {
      adminControls.style.display = 'block';
    }
  }
}

// Create job card element
function createJobCard(job) {
  const card = document.createElement('div');
  card.className = 'job-card';
  
  card.innerHTML = `
    <h4>${job.title}</h4>
    <p>${job.company} – ${job.type} – ${job.location}</p>
    ${isAdmin() ? `
      <div class="job-card-actions">
        <button class="btn-edit" onclick="editJobFromCard(${job.id}); event.stopPropagation();">Edit</button>
        <button class="btn-delete" onclick="deleteJobFromCard(${job.id}); event.stopPropagation();">Delete</button>
      </div>
    ` : ''}
  `;
  
  // Navigate to job detail on click
  card.addEventListener('click', () => {
    window.location.href = `job-detail.html?id=${job.id}`;
  });
  
  return card;
}

// Filter jobs based on search criteria
function filterJobs() {
  const keyword = document.getElementById('searchKeyword')?.value.toLowerCase() || '';
  const location = document.getElementById('searchLocation')?.value.toLowerCase() || '';
  const type = document.getElementById('typeFilter')?.value || '';
  
  const jobs = getAllJobs();
  const jobsList = document.getElementById('jobsList');
  
  if (!jobsList) return;
  
  jobsList.innerHTML = '';
  
  const filteredJobs = jobs.filter(job => {
    const matchesKeyword = !keyword || 
      job.title.toLowerCase().includes(keyword) || 
      job.company.toLowerCase().includes(keyword);
    
    const matchesLocation = !location || 
      job.location.toLowerCase().includes(location);
    
    const matchesType = !type || job.type === type;
    
    return matchesKeyword && matchesLocation && matchesType;
  });
  
  filteredJobs.forEach(job => {
    const jobCard = createJobCard(job);
    jobsList.appendChild(jobCard);
  });
  
  // Update job count
  const jobCount = document.getElementById('jobCount');
  if (jobCount) {
    jobCount.textContent = filteredJobs.length;
  }
}

// Open add job modal
function openAddJobModal() {
  const modal = document.getElementById('jobModal');
  const modalTitle = document.getElementById('modalTitle');
  const form = document.getElementById('jobForm');
  
  modalTitle.textContent = 'Add New Job';
  form.reset();
  document.getElementById('jobId').value = '';
  
  modal.style.display = 'block';
}

// Edit job from card
function editJobFromCard(jobId) {
  const job = getJobById(jobId);
  if (!job) return;
  
  const modal = document.getElementById('jobModal');
  const modalTitle = document.getElementById('modalTitle');
  
  modalTitle.textContent = 'Edit Job';
  
  document.getElementById('jobId').value = job.id;
  document.getElementById('jobTitle').value = job.title;
  document.getElementById('jobCompany').value = job.company;
  document.getElementById('jobType').value = job.type;
  document.getElementById('jobLocation').value = job.location;
  document.getElementById('jobDescription').value = job.description.replace(/<br>/g, '\n').replace(/<[^>]*>/g, '');
  
  modal.style.display = 'block';
}

// Delete job from card
function deleteJobFromCard(jobId) {
  if (confirm('Are you sure you want to delete this job?')) {
    deleteJobById(jobId);
    loadJobs();
    alert('Job deleted successfully!');
  }
}

// Close job modal
function closeJobModal() {
  const modal = document.getElementById('jobModal');
  modal.style.display = 'none';
}

// Handle job form submission
function handleJobSubmit(event) {
  event.preventDefault();
  
  const jobId = document.getElementById('jobId').value;
  const jobData = {
    title: document.getElementById('jobTitle').value,
    company: document.getElementById('jobCompany').value,
    type: document.getElementById('jobType').value,
    location: document.getElementById('jobLocation').value,
    description: document.getElementById('jobDescription').value.replace(/\n/g, '<br>')
  };
  
  if (jobId) {
    // Update existing job
    updateJob(jobId, jobData);
    alert('Job updated successfully!');
  } else {
    // Create new job
    createJob(jobData);
    alert('Job created successfully!');
  }
  
  closeJobModal();
  loadJobs();
}

// Initialize chart
function initChart() {
  const ctx = document.getElementById('unemploymentChart');
  if (!ctx) return;
  
  new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
      datasets: [{
        label: 'Unemployment Rate (%)',
        data: [6, 5.8, 5.5, 5.3, 5, 6.5, 6, 5.8, 5.5, 5.2],
        backgroundColor: '#00ff33'
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('jobModal');
  if (event.target == modal) {
    closeJobModal();
  }
}

// Run on page load
document.addEventListener('DOMContentLoaded', function() {
  loadJobs();
  initChart();
});
