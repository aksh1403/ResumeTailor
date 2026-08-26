import { getTokenSet, computeJaccardSimilarity } from './utils.js';

const DEFAULT_CONFIG = {
  maxExperiences: 2,           // TOP 2 experiences only
  maxProjects: 2,              // TOP 2 projects only
  maxBulletsPerExperience: 3,  // Max 3 bullets per experience
  maxBulletsPerProject: 2,     // Max 2 bullets per project
  redundancyThreshold: 0.5,
  requiredWeight: 3.0,
  preferredWeight: 1.5,
  keywordWeight: 0.5,
  metricBonus: 1.0
};

/**
 * Pure, deterministic function to score entries and select the TOP N most relevant experiences & projects.
 *
 * @param {Object} masterProfile - Master resume profile containing arrays of experience and projects.
 * @param {Object} jdRequirements - Structured job requirements ({ required_skills: [], preferred_skills: [], raw_text: '' }).
 * @param {Object} customConfig - Optional scoring configuration parameters.
 * @returns {Object} Top selected experiences and projects with scored bullets and explanation details.
 */
export function selectBullets(masterProfile, jdRequirements = {}, customConfig = {}) {
  const config = { ...DEFAULT_CONFIG, ...customConfig };

  const reqSkills = new Set(
    (jdRequirements.required_skills || jdRequirements.requiredSkills || [])
      .map(s => s.toLowerCase().trim())
  );
  const prefSkills = new Set(
    (jdRequirements.preferred_skills || jdRequirements.preferredSkills || [])
      .map(s => s.toLowerCase().trim())
  );

  const rawJdText = jdRequirements.raw_text || jdRequirements.rawText || '';
  const jdTokenSet = getTokenSet(rawJdText);

  // Helper to score an individual bullet
  const scoreBullet = (bullet) => {
    const skillTags = (bullet.skill_tags || []).map(t => t.toLowerCase().trim());
    const bulletTokenSet = getTokenSet(bullet.text);

    let matchedRequired = [];
    let matchedPreferred = [];
    let matchedKeywords = [];

    // Tag matching against JD skills
    skillTags.forEach(tag => {
      if (reqSkills.has(tag)) {
        matchedRequired.push(tag);
      } else if (prefSkills.has(tag)) {
        matchedPreferred.push(tag);
      } else {
        // Substring tag matching
        for (const req of reqSkills) {
          if (tag.includes(req) || req.includes(tag)) {
            matchedRequired.push(`${tag} (~${req})`);
            break;
          }
        }
      }
    });

    // Check token overlaps with overall JD text
    bulletTokenSet.forEach(token => {
      if (jdTokenSet.has(token) && !reqSkills.has(token) && !prefSkills.has(token)) {
        matchedKeywords.push(token);
      }
    });

    const reqScore = matchedRequired.length * config.requiredWeight;
    const prefScore = matchedPreferred.length * config.preferredWeight;
    const kwScore = Math.min(matchedKeywords.length * config.keywordWeight, 3.0);
    const hasMetricBonus = (bullet.impact_metric && bullet.impact_metric.trim().length > 0) ? config.metricBonus : 0.0;

    const totalScore = reqScore + prefScore + kwScore + hasMetricBonus;

    return {
      ...bullet,
      scoreDetails: {
        totalScore: Number(totalScore.toFixed(2)),
        matchedRequired,
        matchedPreferred,
        matchedKeywords: matchedKeywords.slice(0, 5),
        hasMetricBonus: hasMetricBonus > 0,
        reqScore,
        prefScore,
        kwScore
      }
    };
  };

  // Helper to filter redundant bullets using Jaccard similarity
  const pickNonRedundantBullets = (scoredBullets, maxCount) => {
    const sorted = [...scoredBullets].sort((a, b) => b.scoreDetails.totalScore - a.scoreDetails.totalScore);
    const selected = [];

    for (const bullet of sorted) {
      if (selected.length >= maxCount) break;

      let isRedundant = false;
      for (const sel of selected) {
        const sim = computeJaccardSimilarity(bullet.text, sel.text);
        if (sim >= config.redundancyThreshold) {
          isRedundant = true;
          break;
        }
      }

      if (!isRedundant) {
        selected.push(bullet);
      }
    }

    // Fallback if strict redundancy removed too many
    if (selected.length < maxCount && sorted.length > selected.length) {
      for (const bullet of sorted) {
        if (selected.length >= maxCount) break;
        if (!selected.some(s => s.id === bullet.id)) {
          selected.push(bullet);
        }
      }
    }

    return selected;
  };

  let totalMasterBullets = 0;

  // 1. SCORE AND RANK EXPERIENCE ENTRIES AS WHOLE UNITS
  const scoredExperiences = (masterProfile.experience || []).map(exp => {
    const scoredBullets = (exp.bullets || []).map(b => {
      totalMasterBullets++;
      return scoreBullet(b);
    });

    const chosenBullets = pickNonRedundantBullets(scoredBullets, config.maxBulletsPerExperience);

    // Sum top bullet scores to get overall experience relevance score
    const entryScore = chosenBullets.reduce((sum, b) => sum + b.scoreDetails.totalScore, 0);

    return {
      ...exp,
      bullets: chosenBullets,
      entryScore: Number(entryScore.toFixed(2))
    };
  });

  // Sort experiences descending by entry relevance score
  scoredExperiences.sort((a, b) => b.entryScore - a.entryScore);

  // Select TOP N experiences only (default top 2)
  const selectedExperience = scoredExperiences.slice(0, config.maxExperiences);


  // 2. SCORE AND RANK PROJECT ENTRIES AS WHOLE UNITS
  const scoredProjects = (masterProfile.projects || []).map(proj => {
    const scoredBullets = (proj.bullets || []).map(b => {
      totalMasterBullets++;
      return scoreBullet(b);
    });

    const chosenBullets = pickNonRedundantBullets(scoredBullets, config.maxBulletsPerProject);

    // Sum top bullet scores to get overall project relevance score
    const entryScore = chosenBullets.reduce((sum, b) => sum + b.scoreDetails.totalScore, 0);

    return {
      ...proj,
      bullets: chosenBullets,
      entryScore: Number(entryScore.toFixed(2))
    };
  });

  // Sort projects descending by entry relevance score
  scoredProjects.sort((a, b) => b.entryScore - a.entryScore);

  // Select TOP N projects only (default top 2)
  const selectedProjects = scoredProjects.slice(0, config.maxProjects);


  // Calculate Summary Stats
  let totalSelectedBullets = 0;
  let scoreSum = 0;

  selectedExperience.forEach(exp => {
    totalSelectedBullets += exp.bullets.length;
    exp.bullets.forEach(b => scoreSum += b.scoreDetails.totalScore);
  });

  selectedProjects.forEach(proj => {
    totalSelectedBullets += proj.bullets.length;
    proj.bullets.forEach(b => scoreSum += b.scoreDetails.totalScore);
  });

  return {
    selectedExperience,
    selectedProjects,
    summaryStats: {
      totalMasterExperiences: (masterProfile.experience || []).length,
      selectedExperiencesCount: selectedExperience.length,
      totalMasterProjects: (masterProfile.projects || []).length,
      selectedProjectsCount: selectedProjects.length,
      totalMasterBullets,
      totalSelectedBullets,
      avgScore: totalSelectedBullets > 0 ? Number((scoreSum / totalSelectedBullets).toFixed(2)) : 0
    }
  };
}
