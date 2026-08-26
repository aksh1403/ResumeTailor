import { storage } from '../src/storage.js';

/**
 * Background Service Worker for ResumeTailor.
 */

chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    console.log('🎉 ResumeTailor extension installed. Initializing master profile seed data...');
    await storage.getMasterProfile();
  }
});

// Listener for background tasks or downloads if required
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'PING') {
    sendResponse({ status: 'PONG' });
  }
  return true;
});
