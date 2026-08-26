import { escapeLatex } from './utils.js';

/**
 * Generates LaTeX document string using Akshat Juneja's single-page template.
 *
 * @param {Object} masterProfile - Full master profile.
 * @param {Object} selectionResult - Result from selectBullets containing selected experience and projects.
 * @param {Map<string, string>} rewrittenBulletsMap - Optional Map of bullet ID -> polished text from LLM pass.
 * @returns {string} Fully compiled LaTeX string.
 */
export function generateLatexResume(masterProfile, selectionResult, rewrittenBulletsMap = new Map()) {
  const contact = masterProfile.contact || {};
  const summary = masterProfile.summary || '';
  const skills = masterProfile.skills || {};
  const education = masterProfile.education || [];
  const achievements = masterProfile.achievements || [];

  const name = escapeLatex(contact.name || 'Akshat Juneja');
  const location = escapeLatex(contact.location || 'Delhi, India');
  const phone = escapeLatex(contact.phone || '+91-9315756827');
  const email = escapeLatex(contact.email || 'akshhatt1403@gmail.com');
  const linkedin = contact.linkedin || 'https://www.linkedin.com/in/akshat-juneja-10764a365/';
  const leetcode = contact.leetcode || 'https://leetcode.com/u/akshatjuneja1435/';
  const gfg = contact.gfg || 'https://www.geeksforgeeks.org/profile/extraakp35q';

  // Helper to format bullet text (prefer rewritten if available, otherwise original)
  const getBulletText = (bullet) => {
    let text = bullet.text;
    if (rewrittenBulletsMap && rewrittenBulletsMap.has(bullet.id)) {
      text = rewrittenBulletsMap.get(bullet.id);
    }
    return escapeLatex(text);
  };

  // 1. PROFESSIONAL SUMMARY
  let summarySection = '';
  if (summary) {
    summarySection = `
%-----------CAREER OBJECTIVE-----------
\\section{PROFESSIONAL SUMMARY}
${escapeLatex(summary)}

\\vspace{6pt}
`;
  }

  // 2. TECHNICAL SKILLS
  const langStr = escapeLatex((skills.languages || []).join(', '));
  const libStr = escapeLatex((skills.libraries || []).join(', '));
  const coreStr = escapeLatex((skills.core_concepts || []).join(', '));

  let skillsSection = `
%-----------PROGRAMMING SKILLS-----------
\\section{TECHNICAL SKILLS}
 \\begin{itemize}[leftmargin=0.15in, label={}]
    \\small{\\item{
     ${langStr ? `\\textbf{Languages:}{ ${langStr}} \\\\` : ''}
     ${libStr ? `\\textbf{Libraries:}{ ${libStr}} \\\\` : ''}
     ${coreStr ? `\\textbf{Core Concepts:}{ ${coreStr}}` : ''}
    }}
 \\end{itemize}
 \\vspace{-4pt}
`;

  // 3. EXPERIENCE
  let experienceSection = '';
  const selectedExp = selectionResult.selectedExperience || [];
  if (selectedExp.length > 0) {
    const expList = selectedExp.map(exp => {
      const company = escapeLatex(exp.company);
      const role = escapeLatex(exp.role);
      const loc = escapeLatex(exp.location);
      const dates = escapeLatex(exp.dates);

      const items = (exp.bullets || [])
        .map(b => `\\resumeItem{${getBulletText(b)}}`)
        .join('\n');

      return `\\resumeSubheading
{${company}}{${loc}}
{${role}}{${dates}}
\\resumeItemListStart
${items}
\\resumeItemListEnd`;
    }).join('\n\n\\vspace{3pt}\n\n');

    experienceSection = `
%-----------EXPERIENCE-----------
\\section{EXPERIENCE}

\\resumeSubHeadingListStart

${expList}

\\resumeSubHeadingListEnd
`;
  }

  // 4. EDUCATION
  let educationSection = '';
  if (education.length > 0) {
    const eduList = education.map(edu => {
      const inst = escapeLatex(edu.institution);
      const dates = escapeLatex(edu.dates);
      const deg = escapeLatex(edu.degree);
      const gpa = edu.gpa ? escapeLatex(edu.gpa) : '';
      const loc = escapeLatex(edu.location);

      const degLine = gpa ? `${deg} - \\textbf{${gpa}}` : deg;

      return `    \\resumeSubheading
      {${inst}}{${dates}}
      {${degLine}}{${loc}}`;
    }).join('\n');

    educationSection = `
%-----------EDUCATION-----------
\\section{EDUCATION}
  \\resumeSubHeadingListStart
${eduList}
  \\resumeSubHeadingListEnd
  \\vspace{8pt}
`;
  }

  // 5. PROJECTS
  let projectsSection = '';
  const selectedProj = selectionResult.selectedProjects || [];
  if (selectedProj.length > 0) {
    const projList = selectedProj.map(proj => {
      const name = escapeLatex(proj.name);
      const tech = escapeLatex((proj.technologies || []).join(', '));

      const items = (proj.bullets || [])
        .map(b => `\\resumeItem{${getBulletText(b)}}`)
        .join('\n');

      return `\\resumeProjectHeading
{\\textbf{\\large{\\underline{${name}}}} $|$ \\small{${tech}}}
\\resumeItemListStart
${items}
\\resumeItemListEnd`;
    }).join('\n\n\\vspace{4pt}\n\n');

    projectsSection = `
%-----------PROJECTS-----------
\\section{PROJECTS}
\\resumeSubHeadingListStart

${projList}

\\resumeSubHeadingListEnd
`;
  }

  // 6. ACHIEVEMENTS & EXTRACURRICULARS
  let achievementsSection = '';
  if (achievements.length > 0) {
    const achItems = achievements
      .map(ach => `   \\resumeItem{${escapeLatex(ach)}}`)
      .join('\n');

    achievementsSection = `
%-----------EXTRACURRICULAR-----------
\\section{ACHIEVEMENTS \\& EXTRACURRICULARS}
\\resumeItemListStart
${achItems}
\\resumeItemListEnd
`;
  }

  // Akshat Juneja's Exact LaTeX Template Header & Preamble
  return `%-------------------------
% Resume in Latex - Optimized for Single Page
% Customized for Akshat Juneja via ResumeTailor
%------------------------

\\documentclass[letterpaper,10pt]{article}

\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage[english]{babel}
\\usepackage{tabularx}
\\usepackage{fontawesome5}
\\usepackage{multicol}
\\input{glyphtounicode}

% Adjust margins - tightened for more space
\\addtolength{\\oddsidemargin}{-0.6in}
\\addtolength{\\evensidemargin}{-0.5in}
\\addtolength{\\textwidth}{1.19in}
\\addtolength{\\topmargin}{-.7in}
\\addtolength{\\textheight}{1.4in}

\\urlstyle{same}
\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}

% Sections formatting
\\titleformat{\\section}{
  \\vspace{-8pt}\\scshape\\raggedright\\large\\bfseries
}{}{0em}{}[\\color{black}\\titlerule \\vspace{-4pt}]

\\pdfgentounicode=1

% Custom commands - Replaced bullets with hyphens
\\newcommand{\\resumeItem}[1]{
  \\item\\small{
    {- #1 \\vspace{-2pt}}
  }
}

\\newcommand{\\resumeSubheading}[4]{
  \\vspace{-1pt}\\item
    \\begin{tabular*}{1.0\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
      \\textbf{#1} & \\textbf{\\small #2} \\\\
      \\textit{\\small#3} & \\textit{\\small #4} \\\\
    \\end{tabular*}\\vspace{-6pt}
}

\\newcommand{\\resumeProjectHeading}[1]{
    \\item
    \\begin{tabular*}{1.0\\textwidth}{l}
      \\small#1\\\\
    \\end{tabular*}\\vspace{-6pt}
}

\\newcommand{\\resumeSubHeadingListStart}{\\begin{itemize}[leftmargin=0.0in, label={}]}
\\newcommand{\\resumeSubHeadingListEnd}{\\end{itemize}\\vspace{-8pt}}
\\newcommand{\\resumeItemListStart}{\\begin{itemize}[leftmargin=0.15in, label={}]}
\\newcommand{\\resumeItemListEnd}{\\end{itemize}\\vspace{-2pt}}

\\begin{document}

%----------HEADING----------
\\begin{center}
    {\\Huge \\scshape ${name}} \\\\ \\vspace{2pt}
    \\small ${location} \\vspace{1pt} \\\\
    \\faPhone\\ ${phone} \\quad
    \\faEnvelope\\ \\href{mailto:${email}}{${email}} \\quad
    \\faLinkedin\\ \\href{${linkedin}}{LinkedIn} \\\\ \\vspace{2pt}
    \\faCode\\ \\href{${leetcode}}{LeetCode} \\quad
    \\faTerminal\\ \\href{${gfg}}{GeeksforGeeks}
\\end{center}

\\vspace{2pt}

${summarySection}
${skillsSection}
${experienceSection}
${educationSection}
${projectsSection}
${achievementsSection}

\\end{document}
`.trim();
}
