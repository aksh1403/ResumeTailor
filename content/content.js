/**
 * Content Script for ResumeTailor: Extracts Job Description from LinkedIn & Greenhouse.
 */

(function () {
  // Prevent duplicate script injection
  if (window.hasResumeTailorContentScript) return;
  window.hasResumeTailorContentScript = true;

  /**
   * Main extractor function targeting LinkedIn & Greenhouse page schemas.
   */
  function extractJobData() {
    const url = window.location.href;
    let title = '';
    let company = '';
    let location = '';
    let rawText = '';

    const host = window.location.hostname;

    if (host.includes('linkedin.com')) {
      // LinkedIn Selectors
      title = getFirstText([
        '.job-details-jobs-unified-top-card__job-title',
        '.jobs-unified-top-card__job-title',
        '.top-card-layout__title',
        'h1.t-24'
      ]) || 'Software Engineer';

      company = getFirstText([
        '.job-details-jobs-unified-top-card__company-name',
        '.jobs-unified-top-card__company-name',
        '.topcard__org-name-link',
        '.jobs-unified-top-card__primary-description a'
      ]) || 'Target Company';

      location = getFirstText([
        '.job-details-jobs-unified-top-card__bullet',
        '.jobs-unified-top-card__bullet',
        '.topcard__flavor--bullet'
      ]) || 'Remote / On-site';

      const jdContainer = document.querySelector(
        '#job-details, .jobs-description__content, .jobs-search__job-details--container, .description__text'
      );
      rawText = jdContainer ? jdContainer.innerText.trim() : document.body.innerText.trim();

    } else if (host.includes('greenhouse.io')) {
      // Greenhouse Selectors
      title = getFirstText([
        '.app-title',
        '#header h1',
        'h1.heading',
        'h1'
      ]) || 'Software Engineer';

      company = getFirstText([
        '.company-name',
        '#header .company',
        '.sub-heading',
        '#header span'
      ]) || extractGreenhouseCompanyFromTitle() || 'Target Company';

      location = getFirstText([
        '.location',
        '.body .location',
        '.office-location'
      ]) || 'Remote';

      const jdContainer = document.querySelector(
        '#content, #main, .job-post, #job_content, #app'
      );
      rawText = jdContainer ? jdContainer.innerText.trim() : document.body.innerText.trim();

    } else {
      // Generic Fallback
      title = document.title || 'Target Role';
      rawText = document.body.innerText.slice(0, 15000);
    }

    // Fallback: If title or text empty, get document title / body
    if (!rawText || rawText.length < 50) {
      rawText = document.body.innerText.slice(0, 15000);
    }

    return {
      title: title.trim(),
      company: company.trim(),
      location: location.trim(),
      rawText: rawText.trim(),
      url: url,
      extractedAt: new Date().toISOString()
    };
  }

  function getFirstText(selectors) {
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el && el.innerText && el.innerText.trim().length > 0) {
        return el.innerText.trim();
      }
    }
    return '';
  }

  function extractGreenhouseCompanyFromTitle() {
    const pageTitle = document.title;
    if (pageTitle.includes('at ')) {
      return pageTitle.split('at ')[1].split(' - ')[0].split(' | ')[0];
    }
    if (pageTitle.includes(' - ')) {
      return pageTitle.split(' - ')[0];
    }
    return '';
  }

  /**
   * Inject floating action button into DOM.
   */
  function injectFabButton() {
    if (document.getElementById('resumetailor-fab-container')) return;

    const container = document.createElement('div');
    container.id = 'resumetailor-fab-container';

    const fabBtn = document.createElement('button');
    fabBtn.id = 'resumetailor-fab-btn';
    fabBtn.innerHTML = `
      <svg viewBox="0 0 24 24">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
      </svg>
      <span>Tailor Resume</span>
    `;

    const toast = document.createElement('div');
    toast.id = 'resumetailor-toast';
    toast.innerHTML = `<span class="toast-icon">✓</span> <span id="resumetailor-toast-text">Job Description Extracted!</span>`;

    container.appendChild(toast);
    container.appendChild(fabBtn);
    document.body.appendChild(container);

    fabBtn.addEventListener('click', () => {
      const data = extractJobData();

      // Store extracted data in chrome.storage.local for popup to consume
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ resumetailor_current_jd: data }, () => {
          showToast(`Extracted: ${data.title} @ ${data.company}`);
        });
      } else {
        showToast(`Extracted: ${data.title} @ ${data.company}`);
      }
    });
  }

  function showToast(message) {
    const toast = document.getElementById('resumetailor-toast');
    const toastText = document.getElementById('resumetailor-toast-text');
    if (toast && toastText) {
      toastText.innerText = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3500);
    }
  }

  // Listen for message from Extension Popup
  if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
      if (request.action === 'EXTRACT_JD') {
        const jdData = extractJobData();
        sendResponse({ success: true, data: jdData });
      }
      return true;
    });
  }

  // Auto-inject button when page finishes loading
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    injectFabButton();
  } else {
    document.addEventListener('DOMContentLoaded', injectFabButton);
  }
})();
