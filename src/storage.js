import { DEFAULT_MASTER_PROFILE } from './seedData.js';

const STORAGE_KEYS = {
  MASTER_PROFILE: 'resumetailor_master_profile',
  API_KEY: 'resumetailor_anthropic_api_key',
  LLM_CONFIG: 'resumetailor_llm_config',
  SETTINGS: 'resumetailor_settings'
};

/**
 * Storage adapter supporting chrome.storage.local with fallback for non-extension environments.
 */
class StorageService {
  constructor() {
    this.isChromeStorageAvailable = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;
  }

  async getLlmConfig() {
    if (this.isChromeStorageAvailable) {
      return new Promise((resolve) => {
        chrome.storage.local.get([STORAGE_KEYS.LLM_CONFIG, STORAGE_KEYS.API_KEY], (result) => {
          const cfg = result?.[STORAGE_KEYS.LLM_CONFIG] || {};
          const legacyKey = result?.[STORAGE_KEYS.API_KEY] || '';
          resolve({
            provider: cfg.provider || 'anthropic',
            apiKey: cfg.apiKey || legacyKey || '',
            customEndpoint: cfg.customEndpoint || '',
            model: cfg.model || ''
          });
        });
      });
    } else {
      const raw = localStorage.getItem(STORAGE_KEYS.LLM_CONFIG);
      if (raw) {
        try { return JSON.parse(raw); } catch (e) {}
      }
      return {
        provider: 'anthropic',
        apiKey: localStorage.getItem(STORAGE_KEYS.API_KEY) || '',
        customEndpoint: '',
        model: ''
      };
    }
  }

  async saveLlmConfig(config) {
    if (this.isChromeStorageAvailable) {
      return new Promise((resolve, reject) => {
        chrome.storage.local.set({
          [STORAGE_KEYS.LLM_CONFIG]: config,
          [STORAGE_KEYS.API_KEY]: config.apiKey || ''
        }, () => {
          if (chrome.runtime.lastError) reject(chrome.runtime.lastError);
          else resolve(true);
        });
      });
    } else {
      localStorage.setItem(STORAGE_KEYS.LLM_CONFIG, JSON.stringify(config));
      localStorage.setItem(STORAGE_KEYS.API_KEY, config.apiKey || '');
      return true;
    }
  }

  async getMasterProfile() {
    if (this.isChromeStorageAvailable) {
      return new Promise((resolve) => {
        chrome.storage.local.get([STORAGE_KEYS.MASTER_PROFILE], (result) => {
          const profile = result?.[STORAGE_KEYS.MASTER_PROFILE];
          // Keep synced with 10-experience, 15-project master profile
          if (!profile || !profile.experience || profile.experience.length < 8) {
            this.saveMasterProfile(DEFAULT_MASTER_PROFILE);
            resolve(DEFAULT_MASTER_PROFILE);
          } else {
            resolve(profile);
          }
        });
      });
    } else {
      const raw = localStorage.getItem(STORAGE_KEYS.MASTER_PROFILE);
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          if (parsed.experience && parsed.experience.length >= 8) {
            return parsed;
          }
        } catch (e) {}
      }
      localStorage.setItem(STORAGE_KEYS.MASTER_PROFILE, JSON.stringify(DEFAULT_MASTER_PROFILE));
      return JSON.parse(JSON.stringify(DEFAULT_MASTER_PROFILE));
    }
  }

  async saveMasterProfile(profile) {
    if (this.isChromeStorageAvailable) {
      return new Promise((resolve, reject) => {
        chrome.storage.local.set({ [STORAGE_KEYS.MASTER_PROFILE]: profile }, () => {
          if (chrome.runtime.lastError) reject(chrome.runtime.lastError);
          else resolve(true);
        });
      });
    } else {
      localStorage.setItem(STORAGE_KEYS.MASTER_PROFILE, JSON.stringify(profile));
      return true;
    }
  }

  async getApiKey() {
    if (this.isChromeStorageAvailable) {
      return new Promise((resolve) => {
        chrome.storage.local.get([STORAGE_KEYS.API_KEY], (result) => {
          resolve(result ? (result[STORAGE_KEYS.API_KEY] || '') : '');
        });
      });
    } else {
      return localStorage.getItem(STORAGE_KEYS.API_KEY) || '';
    }
  }

  async saveApiKey(apiKey) {
    const trimmed = (apiKey || '').trim();
    if (this.isChromeStorageAvailable) {
      return new Promise((resolve, reject) => {
        chrome.storage.local.set({ [STORAGE_KEYS.API_KEY]: trimmed }, () => {
          if (chrome.runtime.lastError) reject(chrome.runtime.lastError);
          else resolve(true);
        });
      });
    } else {
      localStorage.setItem(STORAGE_KEYS.API_KEY, trimmed);
      return true;
    }
  }

  async resetToSeedData() {
    await this.saveMasterProfile(DEFAULT_MASTER_PROFILE);
    return DEFAULT_MASTER_PROFILE;
  }

  async exportProfileJson() {
    const profile = await this.getMasterProfile();
    return JSON.stringify(profile, null, 2);
  }

  async importProfileJson(jsonString) {
    const parsed = JSON.parse(jsonString);
    if (!parsed.contact || !parsed.experience || !parsed.skills) {
      throw new Error('Invalid profile schema. Must contain contact, experience, and skills objects.');
    }
    await this.saveMasterProfile(parsed);
    return parsed;
  }
}

export const storage = new StorageService();
