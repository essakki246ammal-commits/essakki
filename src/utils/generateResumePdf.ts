import { EDUCATION, PROFILE, ProjectItem, SKILLS } from '../data/portfolio';

function escapePdfText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, ' ');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + ' ' + word).length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function downloadResumePdf(projects: ProjectItem[]): void {
  const ops: string[] = [];
  let y = 752;
  const left = 54;

  const addLine = (
    text: string,
    size: number,
    font: 'F1' | 'F2',
    color: [number, number, number] = [15, 23, 42],
    gapAfter = size + 6,
  ) => {
    ops.push(
      `BT /${font} ${size} Tf ${color[0]} ${color[1]} ${color[2]} rg 1 0 0 1 ${left} ${y} Tm (${escapePdfText(text)}) Tj ET`,
    );
    y -= gapAfter;
  };

  const addDivider = () => {
    ops.push(`0.82 0.85 0.90 RG 0.8 w ${left} ${y + 4} m 558 ${y + 4} l S`);
    y -= 14;
  };

  // Header
  addLine(PROFILE.fullName, 22, 'F2', [10, 17, 40], 24);
  addLine(`${PROFILE.role} | CSE Student`, 12, 'F1', [37, 99, 235], 18);
  addLine(
    `Email: ${PROFILE.email}  |  Phone: ${PROFILE.phone}  |  LinkedIn: ${PROFILE.linkedinLabel}`,
    9.5,
    'F1',
    [71, 85, 105],
    18,
  );
  addDivider();

  // Career Goal
  addLine('CAREER GOAL', 11, 'F2', [37, 99, 235], 16);
  for (const line of wrapText(
    `${PROFILE.careerGoal} Passionate about designing and developing clean, responsive, and user-friendly websites while building strong fundamentals in Computer Science and Engineering.`,
    86,
  )) {
    addLine(line, 10, 'F1', [30, 41, 59], 14);
  }
  y -= 8;

  // Education
  addLine('EDUCATION', 11, 'F2', [37, 99, 235], 16);
  for (const edu of EDUCATION) {
    addLine(edu.institution, 11, 'F2', [15, 23, 42], 15);
    addLine(`${edu.degree} | Joining Year: ${edu.joiningYear}`, 10, 'F1', [51, 65, 85], 15);
    for (const line of wrapText(edu.focus, 86)) {
      addLine(line, 9.5, 'F1', [71, 85, 105], 13);
    }
    y -= 8;
  }

  // Skills
  addLine('TECHNICAL SKILLS', 11, 'F2', [37, 99, 235], 16);
  const skillNames = SKILLS.map((s) => s.name).join('  |  ');
  for (const line of wrapText(skillNames, 86)) {
    addLine(line, 10, 'F1', [15, 23, 42], 14);
  }
  y -= 10;

  // Projects
  addLine('PROJECTS', 11, 'F2', [37, 99, 235], 16);
  for (const project of projects.slice(0, 4)) {
    if (y < 95) break;
    addLine(project.title, 11, 'F2', [15, 23, 42], 14);
    addLine(`Technologies: ${project.technologies.join(', ')}`, 9.5, 'F1', [37, 99, 235], 14);
    for (const line of wrapText(project.description, 86)) {
      addLine(line, 9.5, 'F1', [51, 65, 85], 13);
    }
    for (const bullet of project.highlights.slice(0, 3)) {
      for (const line of wrapText(`- ${bullet}`, 84)) {
        addLine(line, 9.5, 'F1', [71, 85, 105], 13);
      }
    }
    y -= 8;
  }

  const streamContent = ops.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'M_Essakkiammal_Resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
