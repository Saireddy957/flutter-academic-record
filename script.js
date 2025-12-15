// =====================================
// FLUTTER LAB PORTFOLIO - FINAL STABLE SCRIPT
// (All Weeks Expanded + Run Button Functionality + Code Formatting Fix)
// =====================================

// === IMPORTS ===
import week1 from './flutter_codes/week1.js';
import week2 from './flutter_codes/week2/week2.js';
import week2_task1 from './flutter_codes/week2/task1.js';
import week2_task2 from './flutter_codes/week2/task2.js';
import week2_task3 from './flutter_codes/week2/task3.js';
import week3 from './flutter_codes/week3/week3.js';
import week3_task1 from './flutter_codes/week3/task1.js';
import week3_task2 from './flutter_codes/week3/task2.js';
import week3_task3 from './flutter_codes/week3/task3.js';
import week3_task4 from './flutter_codes/week3/task4.js';
import week4_task1 from './flutter_codes/week4/task1.js';
import week4_task2 from './flutter_codes/week4/task2.js';
import week4_task3 from './flutter_codes/week4/task3.js';
import week4_task4 from './flutter_codes/week4/task4.js';
import week5_task1 from './flutter_codes/week5/task1.js';
import week5_task2 from './flutter_codes/week5/task2.js';
import week6_task1 from './flutter_codes/week6/task1.js';
import week6_task2 from './flutter_codes/week6/task2.js';
import week6_task3 from './flutter_codes/week6/task3.js';
import week7_task1 from './flutter_codes/week7/task1.js';
import week7_task2 from './flutter_codes/week7/task2.js';
import week7_task3 from './flutter_codes/week7/task3.js';
import week8_task1 from './flutter_codes/week8/task1.js';
import week8_task2 from './flutter_codes/week8/task2.js';
import week8_task3 from './flutter_codes/week8/task3.js';
import week9_task1 from './flutter_codes/week9/task1.js';
import week10_task1 from './flutter_codes/week10/task1.js';
import week10_task2 from './flutter_codes/week10/task2.js';

// === TASK MAP ===
const tasks = {
  1: { ...week1, title: 'Flutter Basic Concepts (27-06-2025)' },
  2: { ...week2, title: 'Installations & Basic Programming Concepts (25-07-2025)', programs: [week2_task1, week2_task2, week2_task3] },
  3: { ...week3, title: 'Android Studio Setup & Flutter Widgets (01-08-2025)', programs: [week3_task1, week3_task2, week3_task3, week3_task4] },
  4: { title: 'Flutter Layouts: Row, Column & Stack (22-08-2025)', programs: [week4_task1, week4_task2, week4_task3, week4_task4] },
  5: { title: 'Emulator, APK & App Deployment (29-08-2025)', programs: [week5_task1, week5_task2] },
  6: { title: 'Flutter Navigation (05-09-2025)', programs: [week6_task1, week6_task2, week6_task3] },
  7: { title: 'Creating and Styling Custom Widgets (12-09-2025)', programs: [week7_task1, week7_task2, week7_task3] },
  8: { title: 'Login Screen with Validations (10-10-2025)', programs: [week8_task1, week8_task2, week8_task3] },
  9: { ...week9_task1, title: 'Fetch Data from REST API (24-10-2025)' },
  10: { title: 'Working with REST APIs (31-10-2025)', programs: [week10_task1, week10_task2] }
};

// === MODAL ELEMENTS ===
const taskModal = document.getElementById('taskModal');
const modalTaskTitle = document.getElementById('modalTaskTitle');
const modalTaskContent = document.getElementById('modalTaskContent');

// === SCROLL LOCK ===
function lockScroll(lock) {
  document.body.style.overflowY = lock ? 'hidden' : 'auto';
}

// === Escape HTML helper (to preserve code formatting) ===
function escapeHtml(text) {
  if (!text) return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// =====================================
// SHOW SINGLE TASK (with Run Button)
// =====================================
window.showTask = function (taskNumber) {
  const task = tasks[String(taskNumber)];
  if (!task) return;

  modalTaskTitle.textContent = task.title || `Task ${taskNumber}`;
  modalTaskContent.innerHTML = '';

  // === THEORY SECTION ===
  if (task.content) {
    const theoryDiv = document.createElement('div');
    theoryDiv.className = 'theory-content';
    theoryDiv.innerHTML = task.content
      .replace(/\n/g, '<br>')
      .replace(/•/g, '&bull;')
      .replace(/(\d+)\.\s/g, '<br><strong>$1.</strong> ');
    modalTaskContent.appendChild(theoryDiv);
  }

  // === PROGRAMS SECTION ===
  if (task.programs && Array.isArray(task.programs)) {
    task.programs.forEach((program, index) => {
      const programDiv = document.createElement('div');
      programDiv.className = 'program-block';

      programDiv.innerHTML = `
        <h3>${program.name || 'Program ' + (index + 1)}</h3>
        <pre class="code-box"><code>${escapeHtml(program.code || 'Code not available.')}</code></pre>
        <button class="run-btn" id="run-${taskNumber}-${index}">Run</button>
        <div class="output-div" id="output-${taskNumber}-${index}"></div>
      `;

      modalTaskContent.appendChild(programDiv);

      // === Attach run button handler ===
      const runBtn = programDiv.querySelector(`#run-${taskNumber}-${index}`);
      runBtn.addEventListener('click', () => {
        const outputDiv = document.getElementById(`output-${taskNumber}-${index}`);
        if (program.output) {
          outputDiv.innerHTML = `
            <img src="${program.output}" alt="Output Screenshot" 
                 class="output-image"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
            <div class="error-message" style="display:none; padding: 20px; background: #ffebee; border: 1px solid #ffcdd2; border-radius: 8px; color: #c62828; text-align: center;">
              <p>📷 Image not found: ${program.output}</p>
              <small>Please check if the image file exists in the correct location.</small>
            </div>`;
        } else {
          outputDiv.innerHTML = `<p>No output available.</p>`;
        }
      });
    });
  }

  requestAnimationFrame(() => taskModal.classList.add('show'));
  lockScroll(true);
};

// =====================================
// CLOSE MODAL
// =====================================
window.closeTaskModal = function () {
  if (!taskModal.classList.contains('show')) return;
  taskModal.classList.remove('show');
  setTimeout(() => {
    modalTaskContent.innerHTML = '';
    lockScroll(false);
  }, 300);
};

// Close modal when clicking backdrop
taskModal.addEventListener('click', (e) => {
  if (e.target === taskModal) closeTaskModal();
});

// ESC to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && taskModal.classList.contains('show')) closeTaskModal();
});

// =====================================
// SHOW COMPLETE RECORD INDEX
// =====================================
window.showCompleteRecord = function () {
  const homePage = document.getElementById('homePage');
  const modal = document.getElementById('taskModal');
  
  // Clear any existing content and create index view
  modalTaskContent.innerHTML = '';
  modalTaskTitle.innerHTML = '';
  
  // Create index view
  modal.innerHTML = `
    <div class="index-view-content">
      <div class="index-header">
        <button class="back-btn" onclick="goBackToHome()">← Back to Home</button>
        <h1>Complete Flutter Lab Record - Index</h1>
      </div>
      <div class="index-body" id="indexContent">
        <div class="index-intro">
          <p>Complete record of all Flutter lab work organized by weeks. Click on any week to view detailed content.</p>
        </div>
        <div class="index-grid" id="indexGrid"></div>
      </div>
    </div>
  `;

  const indexGrid = document.getElementById('indexGrid');
  
  // Create index cards for each week
  Object.keys(tasks).forEach((weekNumber) => {
    const task = tasks[weekNumber];
    
    const weekCard = document.createElement('div');
    weekCard.className = 'index-week-card';
    weekCard.onclick = () => showWeekRecord(weekNumber);
    
    // Count programs
    const programCount = task.programs ? task.programs.length : 0;
    const hasTheory = task.content ? true : false;
    
    weekCard.innerHTML = `
      <div class="week-number">Week ${weekNumber}</div>
      <h3>${task.title}</h3>
      <div class="week-stats">
        ${hasTheory ? '<span class="stat-badge theory">Theory</span>' : ''}
        ${programCount > 0 ? `<span class="stat-badge programs">${programCount} Programs</span>` : ''}
      </div>
      <div class="week-description">
        ${hasTheory ? 'Includes theoretical concepts and explanations' : 'Practical programming tasks and implementations'}
      </div>
      <button class="view-week-btn">View Details →</button>
    `;
    
    indexGrid.appendChild(weekCard);
  });

  // Show the index view
  homePage.style.display = 'none';
  modal.classList.remove('week-view'); // Remove any existing view classes
  modal.classList.add('show', 'index-view');
  lockScroll(false);
};

// =====================================
// SHOW WEEK RECORD (NEW NAVIGATION SYSTEM)
// =====================================
window.showWeekRecord = function (weekNumber) {
  const task = tasks[String(weekNumber)];
  if (!task) return;

  // Hide the main dashboard
  const homePage = document.getElementById('homePage');
  const modal = document.getElementById('taskModal');
  
  // Clear and set up the modal as a full-page week view
  modal.innerHTML = `
    <div class="week-record-content">
      <div class="week-header">
        <button class="back-btn" onclick="goBackToIndex()">← Back to Index</button>
        <button class="home-btn" onclick="goBackToHome()">🏠 Home</button>
        <h1>Week ${weekNumber}: ${task.title}</h1>
      </div>
      <div class="week-body" id="weekContent"></div>
    </div>
  `;

  const weekContent = document.getElementById('weekContent');
  
  // === THEORY SECTION ===
  if (task.content) {
    const theoryDiv = document.createElement('div');
    theoryDiv.className = 'theory-content';
    theoryDiv.innerHTML = task.content
      .replace(/\n/g, '<br>')
      .replace(/•/g, '&bull;')
      .replace(/(\d+)\.\s/g, '<br><strong>$1.</strong> ');
    weekContent.appendChild(theoryDiv);
  }

  // === PROGRAMS SECTION ===
  if (task.programs && Array.isArray(task.programs)) {
    task.programs.forEach((program, index) => {
      const programDiv = document.createElement('div');
      programDiv.className = 'program-block';

      programDiv.innerHTML = `
        <h3>${program.name || 'Program ' + (index + 1)}</h3>
        <pre class="code-box"><code>${escapeHtml(program.code || 'Code not available.')}</code></pre>
        <button class="run-btn" id="run-${weekNumber}-${index}">Run</button>
        <div class="output-div" id="output-${weekNumber}-${index}"></div>
      `;

      weekContent.appendChild(programDiv);

      // Add run button functionality
      const runBtn = document.getElementById(`run-${weekNumber}-${index}`);
      runBtn.addEventListener('click', () => {
        const outputDiv = document.getElementById(`output-${weekNumber}-${index}`);
        if (program.output) {
          outputDiv.innerHTML = `
            <img src="${program.output}" alt="Output Screenshot" 
                 class="output-image"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
            <div class="error-message" style="display:none; padding: 20px; background: #ffebee; border: 1px solid #ffcdd2; border-radius: 8px; color: #c62828; text-align: center;">
              <p>📷 Image not found: ${program.output}</p>
              <small>Please check if the image file exists in the correct location.</small>
            </div>`;
        } else {
          outputDiv.innerHTML = `<p>No output available.</p>`;
        }
      });
    });
  }

  // Show the modal as full page
  homePage.style.display = 'none';
  modal.classList.add('show', 'week-view');
  lockScroll(false); // Allow scrolling in week view
};

// =====================================
// GO BACK TO INDEX
// =====================================
window.goBackToIndex = function () {
  showCompleteRecord();
};

// =====================================
// GO BACK TO HOME
// =====================================
window.goBackToHome = function () {
  const homePage = document.getElementById('homePage');
  const modal = document.getElementById('taskModal');
  
  // Clear all modal classes and content
  modal.classList.remove('show', 'week-view', 'index-view');
  modal.innerHTML = `
    <div class="task-modal-content">
      <button class="task-modal-close" onclick="closeTaskModal()">✖ Close</button>
      <h2 id="modalTaskTitle"></h2>
      <div id="modalTaskContent"></div>
    </div>
  `;
  
  homePage.style.display = 'grid';
  lockScroll(false);
};

// === INIT ===
document.addEventListener('DOMContentLoaded', () => lockScroll(false));
