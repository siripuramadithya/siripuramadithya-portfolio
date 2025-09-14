// Portfolio data
const portfolioData = {
  personalInfo: {
    name: "Adithya",
    title: "3rd Year B.Tech Computer Science Student",
    email: "siripuramadithya9@gmail.com",
    github: "https://github.com/siripuramadithya",
    bio: "Passionate 3rd year Computer Science student with expertise in full-stack development and emerging technologies. Experienced in building scalable applications and working with modern development tools."
  },
  skills: [
    {"name": "HTML5", "level": 90, "icon": "fab fa-html5"},
    {"name": "CSS3", "level": 85, "icon": "fab fa-css3-alt"},
    {"name": "JavaScript", "level": 80, "icon": "fab fa-js-square"},
    {"name": "Bootstrap", "level": 85, "icon": "fab fa-bootstrap"},
    {"name": "Node.js", "level": 75, "icon": "fab fa-node-js"},
    {"name": "Python", "level": 80, "icon": "fab fa-python"},
    {"name": "Java", "level": 85, "icon": "fab fa-java"},
    {"name": "C Language", "level": 80, "icon": "fas fa-code"},
    {"name": "Git", "level": 85, "icon": "fab fa-git-alt"},
    {"name": "GitHub", "level": 90, "icon": "fab fa-github"},
    {"name": "AWS", "level": 70, "icon": "fab fa-aws"}
  ],
  projects: [
    {
      title: "Eye Disease Detection System",
      description: "Advanced machine learning project for automated detection of eye diseases using computer vision and deep learning techniques. Implemented using Python and various ML libraries.",
      technologies: ["Python", "Machine Learning", "Computer Vision", "Deep Learning"],
      github: "#",
      demo: "#",
      featured: true
    },
    {
      title: "Web Development Portfolio",
      description: "Responsive portfolio website showcasing modern web development skills using HTML5, CSS3, JavaScript, and Bootstrap framework.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      github: "#",
      demo: "#",
      featured: false
    },
    {
      title: "Java Console Application",
      description: "Object-oriented programming project demonstrating advanced Java concepts including data structures, algorithms, and design patterns.",
      technologies: ["Java", "OOP", "Data Structures"],
      github: "#",
      demo: "#",
      featured: false
    }
  ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  generateSkills();
  generateProjects();
  initializeNavigation();
  initializeScrollAnimations();
  initializeContactForm();
  handleNavbarScroll();
});

// Navigation functionality
function initializeNavigation() {
  // Handle navbar navigation links
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const sectionId = targetId.substring(1);
        scrollToSection(sectionId);
      }
    });
  });

  // Handle hero section buttons
  const heroButtons = document.querySelectorAll('.hero-buttons a');
  heroButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const sectionId = targetId.substring(1);
        scrollToSection(sectionId);
      }
    });
  });

  // Update active navigation link on scroll
  window.addEventListener('scroll', debounce(updateActiveNavLink, 100));
}

// Smooth scroll to section
function scrollToSection(sectionId) {
  const targetElement = document.getElementById(sectionId);
  if (targetElement) {
    const navbarHeight = document.querySelector('.navbar').offsetHeight;
    const offsetTop = targetElement.offsetTop - navbarHeight - 20;
    
    window.scrollTo({
      top: offsetTop,
      behavior: 'smooth'
    });

    // Close mobile menu if open
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      const bsCollapse = new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  }
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
  const sections = ['home', 'about', 'skills', 'projects', 'contact'];
  const navbarHeight = document.querySelector('.navbar').offsetHeight;
  let currentSection = '';

  sections.forEach(sectionId => {
    const element = document.getElementById(sectionId);
    if (element) {
      const rect = element.getBoundingClientRect();
      const offsetTop = rect.top + window.scrollY - navbarHeight - 100;
      const offsetBottom = rect.bottom + window.scrollY - navbarHeight;
      
      if (window.scrollY >= offsetTop && window.scrollY < offsetBottom) {
        currentSection = sectionId;
      }
    }
  });

  // Update navbar links
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    const linkHref = link.getAttribute('href');
    if (linkHref === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// Handle navbar scroll effects
function handleNavbarScroll() {
  const navbar = document.getElementById('mainNav');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Generate skills section
function generateSkills() {
  const skillsContainer = document.getElementById('skillsContainer');
  if (!skillsContainer) return;

  const skillsHTML = portfolioData.skills.map((skill, index) => `
    <div class="col-lg-4 col-md-6 mb-4">
      <div class="skill-card loading fade-in-up delay-${index % 3 + 1}">
        <div class="skill-icon">
          <i class="${skill.icon}"></i>
        </div>
        <div class="skill-name">${skill.name}</div>
        <div class="skill-progress">
          <div class="skill-progress-bar" data-level="${skill.level}"></div>
        </div>
        <div class="skill-level">${skill.level}%</div>
      </div>
    </div>
  `).join('');

  skillsContainer.innerHTML = skillsHTML;
}

// Generate projects section
function generateProjects() {
  const projectsContainer = document.getElementById('projectsContainer');
  if (!projectsContainer) return;

  const projectsHTML = portfolioData.projects.map((project, index) => `
    <div class="col-lg-4 col-md-6 mb-4">
      <div class="project-card ${project.featured ? 'featured' : ''} loading fade-in-up delay-${index + 1}" style="position: relative;">
        ${project.featured ? '<div style="position: absolute; top: 1rem; right: 1rem; background: var(--accent-color); color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem; font-weight: 600; z-index: 2;">Featured</div>' : ''}
        <div class="project-header">
          <div class="project-icon">
            <i class="fas fa-${project.featured ? 'star' : 'code'}"></i>
          </div>
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="project-tech">
            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${project.github}" class="project-link" ${project.github !== '#' ? 'target="_blank"' : ''}>
              <i class="fab fa-github me-2"></i>GitHub
            </a>
            ${project.demo !== '#' ? `
              <a href="${project.demo}" class="project-link" target="_blank">
                <i class="fas fa-external-link-alt me-2"></i>Demo
              </a>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
  `).join('');

  projectsContainer.innerHTML = projectsHTML;
}

// Initialize scroll animations using Intersection Observer
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('loaded');
        
        // Animate skill progress bars
        if (entry.target.classList.contains('skill-card')) {
          const progressBar = entry.target.querySelector('.skill-progress-bar');
          if (progressBar) {
            const level = progressBar.dataset.level;
            setTimeout(() => {
              progressBar.style.width = level + '%';
            }, 500);
          }
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observer function to watch for loading elements
  function observeLoadingElements() {
    const loadingElements = document.querySelectorAll('.loading');
    loadingElements.forEach(el => {
      observer.observe(el);
    });
  }

  // Initial observation
  setTimeout(observeLoadingElements, 100);
}

// Contact form handling
function initializeContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Clear previous messages
    clearMessages();
    
    // Get form data
    const formData = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      subject: document.getElementById('subject').value.trim(),
      message: document.getElementById('message').value.trim()
    };

    // Validate form
    if (validateContactForm(formData)) {
      handleFormSubmission(formData);
    }
  });
}

// Clear existing messages
function clearMessages() {
  const existingMessages = document.querySelectorAll('.alert.success-message, .alert.error-message');
  existingMessages.forEach(message => message.remove());
}

// Validate contact form
function validateContactForm(data) {
  const errors = [];

  if (!data.name) {
    errors.push('Name is required');
  }

  if (!data.email) {
    errors.push('Email is required');
  } else if (!isValidEmail(data.email)) {
    errors.push('Please enter a valid email address');
  }

  if (!data.subject) {
    errors.push('Subject is required');
  }

  if (!data.message) {
    errors.push('Message is required');
  }

  if (errors.length > 0) {
    showFormErrors(errors);
    return false;
  }

  return true;
}

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show form errors
function showFormErrors(errors) {
  const contactForm = document.getElementById('contactForm');
  
  // Create error container
  const errorContainer = document.createElement('div');
  errorContainer.className = 'alert alert-danger error-message mb-4';
  errorContainer.innerHTML = `
    <strong><i class="fas fa-exclamation-triangle me-2"></i>Please fix the following errors:</strong>
    <ul class="mb-0 mt-2">
      ${errors.map(error => `<li>${error}</li>`).join('')}
    </ul>
  `;

  // Insert error container before the form
  contactForm.parentNode.insertBefore(errorContainer, contactForm);

  // Scroll to error
  errorContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Handle form submission
function handleFormSubmission(data) {
  const contactForm = document.getElementById('contactForm');
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  // Show loading state
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
  submitBtn.disabled = true;

  // Simulate form submission (replace with actual form handling)
  setTimeout(() => {
    // Show success message
    showSuccessMessage();
    
    // Reset form
    contactForm.reset();
    
    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }, 2000);
}

// Show success message
function showSuccessMessage() {
  const contactForm = document.getElementById('contactForm');
  
  // Create success message
  const successMessage = document.createElement('div');
  successMessage.className = 'alert alert-success success-message mb-4';
  successMessage.innerHTML = `
    <strong><i class="fas fa-check-circle me-2"></i>Message sent successfully!</strong> 
    Thank you for your message. I'll get back to you soon.
  `;

  // Insert success message before the form
  contactForm.parentNode.insertBefore(successMessage, contactForm);

  // Scroll to success message
  successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Remove success message after 5 seconds
  setTimeout(() => {
    if (successMessage.parentNode) {
      successMessage.remove();
    }
  }, 5000);
}

// Utility functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Add loading animation to elements as they come into view
function addScrollAnimation() {
  const elements = document.querySelectorAll('.skill-card, .project-card, .contact-item');
  
  elements.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.1}s`;
  });
}

// Add smooth reveal animations on page load
window.addEventListener('load', function() {
  // Add loaded class to hero content
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.classList.add('loaded');
  }
  
  // Initialize additional animations
  addScrollAnimation();
});

// Handle external link clicks for better UX
document.addEventListener('click', function(e) {
  const target = e.target.closest('a');
  if (!target) return;

  const href = target.getAttribute('href');
  
  // Handle email links
  if (href && href.startsWith('mailto:')) {
    // Email link clicked - this will open the default email client
    console.log('Email link clicked:', href);
  }
  
  // Handle external links (GitHub, etc.)
  if (href && href.startsWith('http') && target.getAttribute('target') === '_blank') {
    console.log('External link clicked:', href);
  }
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
  // Handle escape key to close any modals or clear form focus
  if (e.key === 'Escape') {
    const activeElement = document.activeElement;
    if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA')) {
      activeElement.blur();
    }
  }
});

// Add resize handler for responsive adjustments
window.addEventListener('resize', debounce(() => {
  updateActiveNavLink();
}, 250));

// Export functions for potential testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    validateContactForm,
    isValidEmail,
    portfolioData,
    scrollToSection
  };
}