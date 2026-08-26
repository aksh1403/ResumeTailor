import { storage } from '../src/storage.js';
import { generateId, downloadFile } from '../src/utils.js';

let currentProfile = null;

document.addEventListener('DOMContentLoaded', async () => {
  setupTabNavigation();
  await loadData();
  setupEventListeners();
});

function setupTabNavigation() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.dataset.tab;
      document.getElementById(targetId).classList.add('active');
    });
  });
}

async function loadData() {
  const llmConfig = await storage.getLlmConfig();
  const providerSelect = document.getElementById('provider-select');
  if (providerSelect) providerSelect.value = llmConfig.provider || 'anthropic';

  document.getElementById('api-key-input').value = llmConfig.apiKey || '';
  document.getElementById('custom-endpoint-input').value = llmConfig.customEndpoint || '';
  document.getElementById('model-name-input').value = llmConfig.model || '';

  toggleCustomEndpointVisibility();

  currentProfile = await storage.getMasterProfile();
  renderContactAndSkills();
  renderExperience();
  renderProjects();
  renderEducation();
  renderRawJson();
}

function toggleCustomEndpointVisibility() {
  const providerSelect = document.getElementById('provider-select');
  const customGroup = document.getElementById('custom-endpoint-group');
  if (providerSelect && customGroup) {
    customGroup.style.display = providerSelect.value === 'custom' ? 'block' : 'none';
  }
}

function renderContactAndSkills() {
  const c = currentProfile.contact || {};
  document.getElementById('contact-name').value = c.name || '';
  document.getElementById('contact-email').value = c.email || '';
  document.getElementById('contact-phone').value = c.phone || '';
  document.getElementById('contact-location').value = c.location || '';
  document.getElementById('contact-linkedin').value = c.linkedin || '';
  document.getElementById('contact-github').value = c.github || '';
  document.getElementById('contact-portfolio').value = c.portfolio || '';

  const s = currentProfile.skills || {};
  document.getElementById('skills-languages').value = (s.languages || []).join(', ');
  document.getElementById('skills-frameworks').value = (s.frameworks || []).join(', ');
  document.getElementById('skills-tools').value = (s.tools_platforms || []).join(', ');
}

function renderExperience() {
  const container = document.getElementById('experience-list-container');
  container.innerHTML = '';

  (currentProfile.experience || []).forEach((exp, expIdx) => {
    const box = document.createElement('div');
    box.className = 'entry-box';
    box.innerHTML = `
      <div class="entry-header">
        <h4 style="color:#818cf8;">Experience #${expIdx + 1}: ${exp.company || 'New Company'}</h4>
        <button class="btn btn-danger btn-sm delete-exp-btn" data-id="${exp.id}">Delete Experience</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Company</label>
          <input type="text" class="exp-company" value="${exp.company || ''}" data-id="${exp.id}">
        </div>
        <div class="form-group">
          <label>Role / Title</label>
          <input type="text" class="exp-role" value="${exp.role || ''}" data-id="${exp.id}">
        </div>
        <div class="form-group">
          <label>Location</label>
          <input type="text" class="exp-location" value="${exp.location || ''}" data-id="${exp.id}">
        </div>
        <div class="form-group">
          <label>Dates</label>
          <input type="text" class="exp-dates" value="${exp.dates || ''}" data-id="${exp.id}">
        </div>
      </div>
      <div style="margin-top:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <label>Bullet Points (${(exp.bullets || []).length})</label>
          <button class="btn btn-secondary btn-sm add-exp-bullet-btn" data-id="${exp.id}">+ Add Bullet</button>
        </div>
        <div class="exp-bullets-list" data-id="${exp.id}"></div>
      </div>
    `;

    container.appendChild(box);

    // Render Bullets
    const bulletsList = box.querySelector('.exp-bullets-list');
    (exp.bullets || []).forEach((b, bIdx) => {
      const bItem = document.createElement('div');
      bItem.className = 'bullet-item';
      bItem.innerHTML = `
        <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
          <strong style="font-size:12px; color:#94a3b8;">Bullet #${bIdx + 1}</strong>
          <button class="btn btn-danger btn-sm delete-bullet-btn" data-exp-id="${exp.id}" data-b-id="${b.id}">Delete</button>
        </div>
        <textarea class="bullet-text" data-exp-id="${exp.id}" data-b-id="${b.id}">${b.text || ''}</textarea>
        <div class="form-grid" style="margin-top:8px;">
          <div class="form-group">
            <label>Skill Tags (comma separated)</label>
            <input type="text" class="bullet-tags" value="${(b.skill_tags || []).join(', ')}" data-exp-id="${exp.id}" data-b-id="${b.id}">
          </div>
          <div class="form-group">
            <label>Impact Metric (optional)</label>
            <input type="text" class="bullet-metric" value="${b.impact_metric || ''}" data-exp-id="${exp.id}" data-b-id="${b.id}" placeholder="e.g., 40% latency reduction">
          </div>
        </div>
      `;
      bulletsList.appendChild(bItem);
    });
  });
}

function renderProjects() {
  const container = document.getElementById('projects-list-container');
  container.innerHTML = '';

  (currentProfile.projects || []).forEach((proj, projIdx) => {
    const box = document.createElement('div');
    box.className = 'entry-box';
    box.innerHTML = `
      <div class="entry-header">
        <h4 style="color:#a855f7;">Project #${projIdx + 1}: ${proj.name || 'New Project'}</h4>
        <button class="btn btn-danger btn-sm delete-proj-btn" data-id="${proj.id}">Delete Project</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Project Name</label>
          <input type="text" class="proj-name" value="${proj.name || ''}" data-id="${proj.id}">
        </div>
        <div class="form-group">
          <label>Technologies Used (comma separated)</label>
          <input type="text" class="proj-tech" value="${(proj.technologies || []).join(', ')}" data-id="${proj.id}">
        </div>
        <div class="form-group">
          <label>Project Link / URL</label>
          <input type="text" class="proj-link" value="${proj.link || ''}" data-id="${proj.id}">
        </div>
        <div class="form-group">
          <label>Dates</label>
          <input type="text" class="proj-dates" value="${proj.dates || ''}" data-id="${proj.id}">
        </div>
      </div>
      <div style="margin-top:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <label>Project Bullets (${(proj.bullets || []).length})</label>
          <button class="btn btn-secondary btn-sm add-proj-bullet-btn" data-id="${proj.id}">+ Add Bullet</button>
        </div>
        <div class="proj-bullets-list" data-id="${proj.id}"></div>
      </div>
    `;

    container.appendChild(box);

    const bulletsList = box.querySelector('.proj-bullets-list');
    (proj.bullets || []).forEach((b, bIdx) => {
      const bItem = document.createElement('div');
      bItem.className = 'bullet-item';
      bItem.innerHTML = `
        <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
          <strong style="font-size:12px; color:#94a3b8;">Bullet #${bIdx + 1}</strong>
          <button class="btn btn-danger btn-sm delete-proj-bullet-btn" data-proj-id="${proj.id}" data-b-id="${b.id}">Delete</button>
        </div>
        <textarea class="proj-bullet-text" data-proj-id="${proj.id}" data-b-id="${b.id}">${b.text || ''}</textarea>
        <div class="form-grid" style="margin-top:8px;">
          <div class="form-group">
            <label>Skill Tags</label>
            <input type="text" class="proj-bullet-tags" value="${(b.skill_tags || []).join(', ')}" data-proj-id="${proj.id}" data-b-id="${b.id}">
          </div>
          <div class="form-group">
            <label>Impact Metric</label>
            <input type="text" class="proj-bullet-metric" value="${b.impact_metric || ''}" data-proj-id="${proj.id}" data-b-id="${b.id}">
          </div>
        </div>
      `;
      bulletsList.appendChild(bItem);
    });
  });
}

function renderEducation() {
  const container = document.getElementById('education-list-container');
  container.innerHTML = '';

  (currentProfile.education || []).forEach((edu, eduIdx) => {
    const box = document.createElement('div');
    box.className = 'entry-box';
    box.innerHTML = `
      <div class="entry-header">
        <h4 style="color:#34d399;">Education #${eduIdx + 1}: ${edu.degree || 'Degree'}</h4>
        <button class="btn btn-danger btn-sm delete-edu-btn" data-id="${edu.id}">Delete</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label>Degree</label>
          <input type="text" class="edu-degree" value="${edu.degree || ''}" data-id="${edu.id}">
        </div>
        <div class="form-group">
          <label>Institution / University</label>
          <input type="text" class="edu-inst" value="${edu.institution || ''}" data-id="${edu.id}">
        </div>
        <div class="form-group">
          <label>Location</label>
          <input type="text" class="edu-loc" value="${edu.location || ''}" data-id="${edu.id}">
        </div>
        <div class="form-group">
          <label>Dates</label>
          <input type="text" class="edu-dates" value="${edu.dates || ''}" data-id="${edu.id}">
        </div>
        <div class="form-group">
          <label>GPA (optional)</label>
          <input type="text" class="edu-gpa" value="${edu.gpa || ''}" data-id="${edu.id}">
        </div>
        <div class="form-group">
          <label>Highlights (comma separated)</label>
          <input type="text" class="edu-highlights" value="${(edu.highlights || []).join(', ')}" data-id="${edu.id}">
        </div>
      </div>
    `;
    container.appendChild(box);
  });
}

function renderRawJson() {
  document.getElementById('raw-json-textarea').value = JSON.stringify(currentProfile, null, 2);
}

function setupEventListeners() {
  // Save LLM Config
  document.getElementById('save-api-key-btn').addEventListener('click', async () => {
    const config = {
      provider: document.getElementById('provider-select').value,
      apiKey: document.getElementById('api-key-input').value.trim(),
      customEndpoint: document.getElementById('custom-endpoint-input').value.trim(),
      model: document.getElementById('model-name-input').value.trim()
    };
    await storage.saveLlmConfig(config);
    showStatus('api-key-status', `Saved ${config.provider.toUpperCase()} provider settings!`, 'success');
  });

  document.getElementById('provider-select').addEventListener('change', () => {
    toggleCustomEndpointVisibility();
  });

  // Toggle API key visibility
  document.getElementById('toggle-key-btn').addEventListener('click', (e) => {
    const input = document.getElementById('api-key-input');
    if (input.type === 'password') {
      input.type = 'text';
      e.target.innerText = 'Hide';
    } else {
      input.type = 'password';
      e.target.innerText = 'Show';
    }
  });

  // Save All Changes Button
  document.getElementById('save-all-btn').addEventListener('click', async () => {
    collectFormData();
    await storage.saveMasterProfile(currentProfile);
    renderRawJson();
    alert('✅ All changes saved to local storage!');
  });

  // Add Experience
  document.getElementById('add-exp-btn').addEventListener('click', () => {
    collectFormData();
    currentProfile.experience.push({
      id: generateId('exp'),
      company: 'New Company',
      role: 'Software Engineer',
      location: 'Location',
      dates: 'Present',
      bullets: [
        {
          id: generateId('bullet'),
          text: 'Accomplished X by implementing Y resulting in Z.',
          skill_tags: ['JavaScript'],
          impact_metric: ''
        }
      ]
    });
    renderExperience();
  });

  // Add Project
  document.getElementById('add-proj-btn').addEventListener('click', () => {
    collectFormData();
    currentProfile.projects.push({
      id: generateId('proj'),
      name: 'New Project',
      technologies: ['React', 'Node.js'],
      link: '',
      dates: '2024',
      bullets: [
        {
          id: generateId('bullet'),
          text: 'Developed project feature using modern web stack.',
          skill_tags: ['React'],
          impact_metric: ''
        }
      ]
    });
    renderProjects();
  });

  // Add Education
  document.getElementById('add-edu-btn').addEventListener('click', () => {
    collectFormData();
    currentProfile.education.push({
      id: generateId('edu'),
      degree: 'B.S. in Computer Science',
      institution: 'University Name',
      location: 'City, State',
      dates: '2020 – 2024',
      gpa: '3.8',
      highlights: ['Dean List']
    });
    renderEducation();
  });

  // Dynamic Event Delegation for List Container clicks (Add Bullet, Delete Experience/Project/Bullet)
  document.addEventListener('click', (e) => {
    // Delete Experience
    if (e.target.classList.contains('delete-exp-btn')) {
      const id = e.target.dataset.id;
      collectFormData();
      currentProfile.experience = currentProfile.experience.filter(x => x.id !== id);
      renderExperience();
    }
    // Add Exp Bullet
    if (e.target.classList.contains('add-exp-bullet-btn')) {
      const id = e.target.dataset.id;
      collectFormData();
      const exp = currentProfile.experience.find(x => x.id === id);
      if (exp) {
        exp.bullets = exp.bullets || [];
        exp.bullets.push({
          id: generateId('bullet'),
          text: 'New bullet accomplishment details.',
          skill_tags: [],
          impact_metric: ''
        });
      }
      renderExperience();
    }
    // Delete Exp Bullet
    if (e.target.classList.contains('delete-bullet-btn')) {
      const expId = e.target.dataset.expId;
      const bId = e.target.dataset.bId;
      collectFormData();
      const exp = currentProfile.experience.find(x => x.id === expId);
      if (exp) {
        exp.bullets = exp.bullets.filter(b => b.id !== bId);
      }
      renderExperience();
    }

    // Delete Project
    if (e.target.classList.contains('delete-proj-btn')) {
      const id = e.target.dataset.id;
      collectFormData();
      currentProfile.projects = currentProfile.projects.filter(x => x.id !== id);
      renderProjects();
    }
    // Add Proj Bullet
    if (e.target.classList.contains('add-proj-bullet-btn')) {
      const id = e.target.dataset.id;
      collectFormData();
      const proj = currentProfile.projects.find(x => x.id === id);
      if (proj) {
        proj.bullets = proj.bullets || [];
        proj.bullets.push({
          id: generateId('bullet'),
          text: 'Project feature implementation details.',
          skill_tags: [],
          impact_metric: ''
        });
      }
      renderProjects();
    }
    // Delete Proj Bullet
    if (e.target.classList.contains('delete-proj-bullet-btn')) {
      const projId = e.target.dataset.projId;
      const bId = e.target.dataset.bId;
      collectFormData();
      const proj = currentProfile.projects.find(x => x.id === projId);
      if (proj) {
        proj.bullets = proj.bullets.filter(b => b.id !== bId);
      }
      renderProjects();
    }

    // Delete Education
    if (e.target.classList.contains('delete-edu-btn')) {
      const id = e.target.dataset.id;
      collectFormData();
      currentProfile.education = currentProfile.education.filter(x => x.id !== id);
      renderEducation();
    }
  });

  // Export JSON
  document.getElementById('export-json-btn').addEventListener('click', async () => {
    collectFormData();
    const jsonStr = JSON.stringify(currentProfile, null, 2);
    downloadFile('master_profile.json', jsonStr, 'application/json');
  });

  // Import JSON Trigger
  document.getElementById('import-json-trigger-btn').addEventListener('click', () => {
    document.getElementById('import-file-input').click();
  });

  document.getElementById('import-file-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        currentProfile = await storage.importProfileJson(evt.target.result);
        renderContactAndSkills();
        renderExperience();
        renderProjects();
        renderEducation();
        renderRawJson();
        showStatus('backup-status', 'Imported profile successfully!', 'success');
      } catch (err) {
        showStatus('backup-status', `Import Error: ${err.message}`, 'error');
      }
    };
    reader.readAsText(file);
  });

  // Reset to Seed
  document.getElementById('reset-seed-btn').addEventListener('click', async () => {
    if (confirm('Are you sure you want to reset your master profile to the sample seed data? Current edits will be overwritten.')) {
      currentProfile = await storage.resetToSeedData();
      renderContactAndSkills();
      renderExperience();
      renderProjects();
      renderEducation();
      renderRawJson();
      showStatus('backup-status', 'Profile reset to seed data.', 'success');
    }
  });

  // Validate & Apply RAW JSON
  document.getElementById('save-raw-json-btn').addEventListener('click', async () => {
    const rawVal = document.getElementById('raw-json-textarea').value;
    try {
      currentProfile = await storage.importProfileJson(rawVal);
      renderContactAndSkills();
      renderExperience();
      renderProjects();
      renderEducation();
      showStatus('backup-status', 'RAW JSON parsed and saved!', 'success');
    } catch (err) {
      showStatus('backup-status', `JSON Error: ${err.message}`, 'error');
    }
  });
}

/**
 * Scrapes all input fields back into `currentProfile` state object.
 */
function collectFormData() {
  if (!currentProfile) return;

  // Contact
  currentProfile.contact = {
    name: document.getElementById('contact-name').value.trim(),
    email: document.getElementById('contact-email').value.trim(),
    phone: document.getElementById('contact-phone').value.trim(),
    location: document.getElementById('contact-location').value.trim(),
    linkedin: document.getElementById('contact-linkedin').value.trim(),
    github: document.getElementById('contact-github').value.trim(),
    portfolio: document.getElementById('contact-portfolio').value.trim()
  };

  // Skills
  currentProfile.skills = {
    languages: parseCommaList(document.getElementById('skills-languages').value),
    frameworks: parseCommaList(document.getElementById('skills-frameworks').value),
    tools_platforms: parseCommaList(document.getElementById('skills-tools').value)
  };

  // Experience
  (currentProfile.experience || []).forEach(exp => {
    const compEl = document.querySelector(`.exp-company[data-id="${exp.id}"]`);
    if (compEl) exp.company = compEl.value.trim();

    const roleEl = document.querySelector(`.exp-role[data-id="${exp.id}"]`);
    if (roleEl) exp.role = roleEl.value.trim();

    const locEl = document.querySelector(`.exp-location[data-id="${exp.id}"]`);
    if (locEl) exp.location = locEl.value.trim();

    const datesEl = document.querySelector(`.exp-dates[data-id="${exp.id}"]`);
    if (datesEl) exp.dates = datesEl.value.trim();

    (exp.bullets || []).forEach(b => {
      const textEl = document.querySelector(`.bullet-text[data-b-id="${b.id}"]`);
      if (textEl) b.text = textEl.value.trim();

      const tagsEl = document.querySelector(`.bullet-tags[data-b-id="${b.id}"]`);
      if (tagsEl) b.skill_tags = parseCommaList(tagsEl.value);

      const metricEl = document.querySelector(`.bullet-metric[data-b-id="${b.id}"]`);
      if (metricEl) b.impact_metric = metricEl.value.trim();
    });
  });

  // Projects
  (currentProfile.projects || []).forEach(proj => {
    const nameEl = document.querySelector(`.proj-name[data-id="${proj.id}"]`);
    if (nameEl) proj.name = nameEl.value.trim();

    const techEl = document.querySelector(`.proj-tech[data-id="${proj.id}"]`);
    if (techEl) proj.technologies = parseCommaList(techEl.value);

    const linkEl = document.querySelector(`.proj-link[data-id="${proj.id}"]`);
    if (linkEl) proj.link = linkEl.value.trim();

    const datesEl = document.querySelector(`.proj-dates[data-id="${proj.id}"]`);
    if (datesEl) proj.dates = datesEl.value.trim();

    (proj.bullets || []).forEach(b => {
      const textEl = document.querySelector(`.proj-bullet-text[data-b-id="${b.id}"]`);
      if (textEl) b.text = textEl.value.trim();

      const tagsEl = document.querySelector(`.proj-bullet-tags[data-b-id="${b.id}"]`);
      if (tagsEl) b.skill_tags = parseCommaList(tagsEl.value);

      const metricEl = document.querySelector(`.proj-bullet-metric[data-b-id="${b.id}"]`);
      if (metricEl) b.impact_metric = metricEl.value.trim();
    });
  });

  // Education
  (currentProfile.education || []).forEach(edu => {
    const degEl = document.querySelector(`.edu-degree[data-id="${edu.id}"]`);
    if (degEl) edu.degree = degEl.value.trim();

    const instEl = document.querySelector(`.edu-inst[data-id="${edu.id}"]`);
    if (instEl) edu.institution = instEl.value.trim();

    const locEl = document.querySelector(`.edu-loc[data-id="${edu.id}"]`);
    if (locEl) edu.location = locEl.value.trim();

    const datesEl = document.querySelector(`.edu-dates[data-id="${edu.id}"]`);
    if (datesEl) edu.dates = datesEl.value.trim();

    const gpaEl = document.querySelector(`.edu-gpa[data-id="${edu.id}"]`);
    if (gpaEl) edu.gpa = gpaEl.value.trim();

    const hEl = document.querySelector(`.edu-highlights[data-id="${edu.id}"]`);
    if (hEl) edu.highlights = parseCommaList(hEl.value);
  });
}

function parseCommaList(str) {
  if (!str) return [];
  return str.split(',').map(s => s.trim()).filter(Boolean);
}

function showStatus(elementId, msg, type = 'success') {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.innerText = msg;
  el.className = `status-msg status-${type}`;
  el.style.display = 'block';
  setTimeout(() => {
    el.style.display = 'none';
  }, 4000);
}
