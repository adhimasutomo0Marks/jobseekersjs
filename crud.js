// CRUD Operations for Jobs

// Initialize jobs in localStorage with sample data
function initializeJobs() {
  if (!localStorage.getItem('jobs')) {
    const sampleJobs = [
      {
        id: 1,
        title: 'Full-stack Developer',
        company: 'T-Corp',
        type: 'Full-Time',
        location: 'Silicon Valley, CA',
        description: `We are looking for a skilled Full-stack Developer with experience in front-end and back-end frameworks.
        <br><br>
        🔹 Responsibilities:
        <ul>
          <li>Develop and maintain scalable web applications</li>
          <li>Collaborate with designers, engineers, and product managers</li>
          <li>Write clean, testable, and efficient code</li>
        </ul>
        🔹 Requirements:
        <ul>
          <li>3+ years experience with JavaScript, Node.js, React</li>
          <li>Understanding of databases (MySQL, MongoDB)</li>
          <li>Strong problem-solving skills</li>
        </ul>`,
        datePosted: new Date().toISOString()
      },
      {
        id: 2,
        title: 'Therapeutic Specialist',
        company: 'Yellow Corp',
        type: 'Full-Time',
        location: 'Florida, MIA',
        description: `Yellow Corp is seeking a passionate Therapeutic Specialist to support our healthcare programs.
        <br><br>
        🔹 Responsibilities:
        <ul>
          <li>Provide guidance to patients in therapy sessions</li>
          <li>Collaborate with medical professionals and caregivers</li>
          <li>Maintain detailed progress reports</li>
        </ul>
        🔹 Requirements:
        <ul>
          <li>Background in Psychology or Healthcare</li>
          <li>Empathetic communication and listening skills</li>
          <li>Experience in therapy or counseling is a plus</li>
        </ul>`,
        datePosted: new Date().toISOString()
      },
      {
        id: 3,
        title: 'Marketing Specialist',
        company: 'The Whole Market',
        type: 'Part-Time',
        location: 'Remote',
        description: `We are seeking a creative Marketing Specialist to join our growing team remotely.
        <br><br>
        🔹 Responsibilities:
        <ul>
          <li>Develop and execute marketing campaigns</li>
          <li>Manage social media and content strategies</li>
          <li>Conduct market research and competitor analysis</li>
        </ul>
        🔹 Requirements:
        <ul>
          <li>Experience in digital marketing and SEO</li>
          <li>Strong writing and communication skills</li>
          <li>Ability to work independently in a remote setting</li>
        </ul>`,
        datePosted: new Date().toISOString()
      }
    ];
    
    localStorage.setItem('jobs', JSON.stringify(sampleJobs));
  }
}

// CREATE - Add new job
function createJob(jobData) {
  const jobs = getAllJobs();
  const newJob = {
    id: Date.now(),
    ...jobData,
    datePosted: new Date().toISOString()
  };
  
  jobs.push(newJob);
  localStorage.setItem('jobs', JSON.stringify(jobs));
  
  return newJob;
}

// READ - Get all jobs
function getAllJobs() {
  initializeJobs();
  return JSON.parse(localStorage.getItem('jobs') || '[]');
}

// READ - Get single job by ID
function getJobById(id) {
  const jobs = getAllJobs();
  return jobs.find(job => job.id == id);
}

// UPDATE - Update existing job
function updateJob(id, jobData) {
  const jobs = getAllJobs();
  const index = jobs.findIndex(job => job.id == id);
  
  if (index !== -1) {
    jobs[index] = {
      ...jobs[index],
      ...jobData,
      id: jobs[index].id, // Keep original ID
      datePosted: jobs[index].datePosted // Keep original date
    };
    
    localStorage.setItem('jobs', JSON.stringify(jobs));
    return jobs[index];
  }
  
  return null;
}

// DELETE - Delete job
function deleteJobById(id) {
  const jobs = getAllJobs();
  const filteredJobs = jobs.filter(job => job.id != id);
  
  localStorage.setItem('jobs', JSON.stringify(filteredJobs));
  
  return filteredJobs.length < jobs.length; // Returns true if deleted
}

// Check if current user is admin
function isAdmin() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  return currentUser.isAdmin || false;
}

// Initialize on load
initializeJobs();
