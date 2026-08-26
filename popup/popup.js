import { storage } from '../src/storage.js';
import { selectBullets } from '../src/selectionEngine.js';
import { parseJobDescription, rewriteBullets } from '../src/llm.js';
import { generateLatexResume } from '../src/latexEngine.js';
import { downloadFile } from '../src/utils.js';

let currentJdData = null;
let masterProfile = null;
let llmConfig = null;

document.addEventListener('DOMContentLoaded', async () => {
  setupEventListeners();
  await initializePopup();
});

async function initializePopup() {
  masterProfile = await storage.getMasterProfile();
  llmConfig = await storage.getLlmConfig();

  // Try to load cached JD data from storage first
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(['resumetailor_current_jd'], (result) => {
      if (result && result.resumetailor_current_jd) {
        displayJdData(result.resumetailor_current_jd);
      } else {
        scanActiveTab();
      }
    });
  } else {
    // Non-extension fallback sample
    displayJdData({
      title: 'Senior Full Stack Engineer',
      company: 'TechFlow Systems',
      rawText: 'We are seeking a Senior Full Stack Engineer proficient in React, TypeScript, Node.js, GraphQL, and AWS. Must have experience with Docker, Micro-frontends, and PostgreSQL.'
    });
  }
}

function scanActiveTab() {
  setStatus('Scanning active browser tab...', true);

  if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.query) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs || tabs.length === 0) {
        setStatus('No active tab found.');
        return;
      }

      const activeTab = tabs[0];
      chrome.tabs.sendMessage(activeTab.id, { action: 'EXTRACT_JD' }, (response) => {
        if (chrome.runtime.lastError || !response || !response.data) {
          // If content script not injected yet, execute script dynamically
          chrome.scripting.executeScript({
            target: { tabId: activeTab.id },
            files: ['content/content.js']
          }, () => {
            if (chrome.runtime.lastError) {
              setStatus('Failed to extract page automatically. Please paste JD manually.');
            } else {
              setTimeout(() => scanActiveTab(), 300);
            }
          });
        } else {
          displayJdData(response.data);
          setStatus('Extracted JD from active page!');
        }
      });
    });
  } else {
    setStatus('Ready (Stand-alone mode)');
  }
}

function displayJdData(data) {
  currentJdData = data;
  document.getElementById('jd-title').innerText = data.title || 'Target Job Role';
  document.getElementById('jd-company').innerText = `${data.company || 'Target Company'} ${data.location ? '• ' + data.location : ''}`;
  document.getElementById('jd-text-area').value = data.rawText || '';
}

function setupEventListeners() {
  document.getElementById('open-options-btn').addEventListener('click', () => {
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      window.open('../options/options.html', '_blank');
    }
  });

  document.getElementById('extract-active-btn').addEventListener('click', () => {
    scanActiveTab();
  });

  document.getElementById('generate-btn').addEventListener('click', async () => {
    await runTailoringPipeline();
  });
}

async function runTailoringPipeline() {
  const generateBtn = document.getElementById('generate-btn');
  generateBtn.disabled = true;

  try {
    const rawJdText = document.getElementById('jd-text-area').value.trim();
    if (!rawJdText || rawJdText.length < 30) {
      throw new Error('Please enter or extract a valid Job Description before generating.');
    }

    const maxExperiences = parseInt(document.getElementById('max-experiences').value, 10) || 2;
    const maxProjects = parseInt(document.getElementById('max-projects').value, 10) || 2;
    const maxBullets = parseInt(document.getElementById('max-bullets').value, 10) || 3;
    const shouldRewrite = document.getElementById('enable-llm-rewrite').checked;

    // STEP 1: Parse JD Requirements
    setStatus(`Step 1/4: Parsing JD via ${llmConfig?.provider?.toUpperCase() || 'LLM'}...`, true);
    let jdRequirements = {};

    const hasApiKeyOrCustom = (llmConfig?.apiKey && llmConfig.apiKey.length > 3) || llmConfig?.provider === 'custom';

    if (hasApiKeyOrCustom) {
      try {
        jdRequirements = await parseJobDescription(llmConfig, rawJdText);
      } catch (err) {
        console.warn('LLM JD Parsing failed, falling back to keyword extraction:', err.message);
        jdRequirements = buildFallbackJdRequirements(rawJdText);
      }
    } else {
      jdRequirements = buildFallbackJdRequirements(rawJdText);
    }

    // STEP 2: Deterministic Bullet & Entry Selection
    setStatus('Step 2/4: Ranking and selecting top entries & bullets...', true);
    const selectionResult = selectBullets(masterProfile, jdRequirements, {
      maxExperiences: maxExperiences,
      maxProjects: maxProjects,
      maxBulletsPerExperience: maxBullets,
      maxBulletsPerProject: 2
    });

    renderBulletPreview(selectionResult);

    // Collect all selected bullet objects
    const selectedBulletsList = [];
    (selectionResult.selectedExperience || []).forEach(exp => selectedBulletsList.push(...(exp.bullets || [])));
    (selectionResult.selectedProjects || []).forEach(proj => selectedBulletsList.push(...(proj.bullets || [])));

    // STEP 3: LLM Rewrite Pass (Optional & Strict)
    let rewrittenMap = new Map();
    if (shouldRewrite && hasApiKeyOrCustom) {
      setStatus(`Step 3/4: Polishing tone via ${llmConfig?.provider?.toUpperCase()}...`, true);
      try {
        rewrittenMap = await rewriteBullets(llmConfig, selectedBulletsList, jdRequirements);
      } catch (err) {
        console.warn('LLM Bullet rewrite pass failed, using original bullets:', err.message);
      }
    } else {
      setStatus('Step 3/4: Skipping LLM rewrite pass (No API key or unchecked)...');
    }

    // STEP 4: LaTeX Generation & Download
    setStatus('Step 4/4: Generating LaTeX resume file...', true);
    const latexOutput = generateLatexResume(masterProfile, selectionResult, rewrittenMap);

    const safeTitle = (currentJdData?.company || 'Tailored').replace(/[^a-zA-Z0-9]/g, '_');
    const filename = `Resume_${safeTitle}_${Date.now().toString().slice(-4)}.tex`;

    downloadFile(filename, latexOutput, 'text/x-tex');

    setStatus(`✅ Tailored Resume downloaded: ${filename}!`);

  } catch (err) {
    console.error('Tailoring Pipeline Error:', err);
    setStatus(`❌ Error: ${err.message}`);
  } finally {
    generateBtn.disabled = false;
  }
}

function buildFallbackJdRequirements(rawText) {
  const commonTech = [
    'React', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 'Go', 'GraphQL',
    'Docker', 'Kubernetes', 'AWS', 'PostgreSQL', 'Redis', 'SQL', 'Git', 'CI/CD', 'REST'
  ];

  const foundReq = [];
  commonTech.forEach(tech => {
    if (new RegExp(`\\b${tech}\\b`, 'i').test(rawText)) {
      foundReq.push(tech);
    }
  });

  return {
    required_skills: foundReq,
    preferred_skills: [],
    role_focus: 'Software Engineer',
    seniority: 'Mid-Senior',
    raw_text: rawText
  };
}

function renderBulletPreview(selectionResult) {
  const container = document.getElementById('bullet-preview-container');
  const badge = document.getElementById('summary-stats-badge');
  container.innerHTML = '';

  const stats = selectionResult.summaryStats || {};
  badge.innerText = `${stats.selectedExperiencesCount || 0}/${stats.totalMasterExperiences || 0} Exps, ${stats.selectedProjectsCount || 0}/${stats.totalMasterProjects || 0} Projs (${stats.totalSelectedBullets || 0} bullets)`;

  const allSelected = [];
  (selectionResult.selectedExperience || []).forEach(exp => {
    (exp.bullets || []).forEach(b => allSelected.push({ ...b, source: exp.company }));
  });
  (selectionResult.selectedProjects || []).forEach(proj => {
    (proj.bullets || []).forEach(b => allSelected.push({ ...b, source: proj.name }));
  });

  if (allSelected.length === 0) {
    container.innerHTML = '<div style="color: var(--text-muted); padding: 8px;">No bullets matched selection criteria.</div>';
    return;
  }

  allSelected.forEach(b => {
    const details = b.scoreDetails || {};
    const item = document.createElement('div');
    item.className = 'preview-item';

    const reqChips = (details.matchedRequired || []).map(t => `<span class="tag-chip">${t}</span>`).join('');
    const kwChips = (details.matchedKeywords || []).map(t => `<span class="tag-chip" style="color:#34d399; background:rgba(16,185,129,0.15);">${t}</span>`).join('');

    item.innerHTML = `
      <div class="preview-header">
        <strong style="color: #818cf8;">${b.source}</strong>
        <span class="score-badge">Score: ${details.totalScore || 0}</span>
      </div>
      <div style="color: #cbd5e1; margin-bottom: 4px;">${b.text}</div>
      <div>
        ${reqChips}
        ${kwChips}
        ${details.hasMetricBonus ? '<span class="tag-chip" style="color:#f59e0b; background:rgba(245,158,11,0.15);">+1 Metric</span>' : ''}
      </div>
    `;
    container.appendChild(item);
  });
}

function setStatus(message, isSpinning = false) {
  const el = document.getElementById('status-message');
  if (!el) return;

  if (isSpinning) {
    el.innerHTML = `<span class="spinner"></span> <span>${message}</span>`;
  } else {
    el.innerText = message;
  }
}
