/**
 * Standalone Unit Tests for Selection Engine - Multi-Domain Test Suite
 * Run with: node tests/testSelectionEngine.js
 */

import { selectBullets } from '../src/selectionEngine.js';
import { DEFAULT_MASTER_PROFILE } from '../src/seedData.js';

function runTests() {
  console.log('🧪 Starting Multi-Domain Selection Engine Tests...\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failed++;
    }
  }

  // Domain 1: Cybersecurity & Penetration Testing Job Description
  console.log('🔒 Testing Domain 1: Cybersecurity Job Posting...');
  const cyberJd = {
    required_skills: ['Cybersecurity', 'Penetration Testing', 'Burp Suite', 'OWASP', 'Cryptography', 'AES-256'],
    preferred_skills: ['Wireshark', 'Metasploit', 'Snort'],
    role_focus: 'Cybersecurity Analyst & Security Engineer',
    seniority: 'Mid-Senior',
    raw_text: 'We are seeking a Cybersecurity Analyst skilled in Penetration Testing, Burp Suite, OWASP Top 10 vulnerabilities, AES-256 cryptography, and network security.'
  };

  const cyberResult = selectBullets(DEFAULT_MASTER_PROFILE, cyberJd, { maxBulletsPerExperience: 2 });
  const cyberExp = cyberResult.selectedExperience.find(e => e.company.includes('CyberShield'));
  const cyberProj = cyberResult.selectedProjects.find(p => p.name.includes('SecureVault'));

  assert(cyberExp && cyberExp.bullets.length > 0, 'Selects CyberShield internship for Cybersecurity JD');
  assert(cyberExp?.bullets[0]?.scoreDetails?.matchedRequired?.length > 0, 'Cybersecurity bullet matched required security tags');
  assert(cyberProj && cyberProj.bullets.length > 0, 'Selects SecureVault project for Cybersecurity JD');

  // Domain 2: Mobile App Developer (React Native / Flutter) Job Description
  console.log('\n📱 Testing Domain 2: Mobile App Developer Job Posting...');
  const mobileJd = {
    required_skills: ['React Native', 'Flutter', 'Mobile App Development', 'iOS', 'Android', 'Redux'],
    preferred_skills: ['Firebase', 'Dart', 'Bluetooth LE'],
    role_focus: 'Mobile App Engineer (iOS/Android)',
    seniority: 'Mid-Senior',
    raw_text: 'Looking for a Senior Mobile App Developer proficient in React Native, Flutter, Redux, iOS, and Android to build cross-platform mobile apps.'
  };

  const mobileResult = selectBullets(DEFAULT_MASTER_PROFILE, mobileJd, { maxBulletsPerExperience: 2 });
  const mobileExp = mobileResult.selectedExperience.find(e => e.company.includes('NextGen Mobile'));
  const mobileProj = mobileResult.selectedProjects.find(p => p.name.includes('FitPulse'));

  assert(mobileExp && mobileExp.bullets.length > 0, 'Selects NextGen Mobile internship for Mobile JD');
  assert(mobileExp?.bullets[0]?.scoreDetails?.matchedRequired?.includes('react native') || mobileExp?.bullets[0]?.scoreDetails?.matchedRequired?.includes('flutter'), 'Mobile bullet matched React Native/Flutter tag');
  assert(mobileProj && mobileProj.bullets.length > 0, 'Selects FitPulse mobile project for Mobile JD');

  // Domain 3: Machine Learning & NLP Engineer Job Description
  console.log('\n🤖 Testing Domain 3: Machine Learning & NLP Engineer Job Posting...');
  const mlJd = {
    required_skills: ['Python', 'Machine Learning', 'NLP', 'BERT', 'Scikit-Learn', 'PyTorch'],
    preferred_skills: ['TF-IDF', 'Feature Engineering'],
    role_focus: 'AI & NLP Research Engineer',
    seniority: 'Senior',
    raw_text: 'We are hiring a Machine Learning Engineer with strong NLP experience, PyTorch, BERT, and Scikit-Learn for AI product development.'
  };

  const mlResult = selectBullets(DEFAULT_MASTER_PROFILE, mlJd, { maxBulletsPerExperience: 2 });
  const mlExp = mlResult.selectedExperience.find(e => e.company.includes('IICT'));
  const mlProj = mlResult.selectedProjects.find(p => p.name.includes('Customer Support'));

  assert(mlExp && mlExp.bullets.length > 0, 'Selects IICT AI & ML internship for ML JD');
  assert(mlProj && mlProj.bullets.length > 0, 'Selects Customer Support ML project for ML JD');

  console.log(`\n📊 Multi-Domain Test Summary: ${passed} Passed, ${failed} Failed.`);
}

runTests();
