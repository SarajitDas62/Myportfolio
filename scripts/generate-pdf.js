import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

// Create a directory for scripts if it doesn't exist
const dir = './scripts';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir);
}

const doc = new PDFDocument({ size: 'A4', margin: 40 });
const writeStream = fs.createWriteStream('./public/resume.pdf');
doc.pipe(writeStream);

// Helper for drawing lines below sections
const drawSectionHeader = (title) => {
  doc.moveDown(0.5);
  doc.font('Helvetica-Bold').fontSize(11).fillColor('#000000').text(title);
  doc.moveDown(0.2);
  const y = doc.y;
  doc.moveTo(40, y).lineTo(555, y).strokeColor('#333333').lineWidth(1).stroke();
  doc.moveDown(0.4);
};

// --- HEADER ---
doc.font('Helvetica-Bold').fontSize(22).fillColor('#000000').text('SARAJIT DAS', { align: 'center' });
doc.moveDown(0.2);
doc.font('Helvetica').fontSize(9.5).fillColor('#333333').text(
  '+91-8414861716   |   sarajitdas62@gmail.com   |   Kolkata, India',
  { align: 'center' }
);
doc.moveDown(0.8);

// --- SUMMARY ---
drawSectionHeader('SUMMARY');
doc.font('Helvetica').fontSize(9.5).fillColor('#333333').text(
  'Motivated B.Tech Computer Science student specializing in web development, machine learning, and data analytics. Experienced in building responsive web applications and AI-powered dashboards. Passionate about solving real-world problems through technology and eager to contribute to dynamic software development teams while continuously growing technical skills and industry knowledge.',
  { lineGap: 3 }
);

// --- EDUCATION ---
drawSectionHeader('EDUCATION');

// Sister Nivedita
const y1 = doc.y;
doc.font('Helvetica-Bold').fontSize(10).fillColor('#000000').text('Sister Nivedita University', 40, y1);
doc.font('Helvetica').fontSize(9.5).fillColor('#000000').text('2024 - 2027', 450, y1, { width: 105, align: 'right' });

doc.font('Helvetica-Oblique').fontSize(9.5).fillColor('#333333').text('B.Tech - Computer Science & Engineering (Pursuing)', 40, doc.y + 2);
doc.font('Helvetica').fontSize(9.5).fillColor('#333333').text('Kolkata', 450, doc.y - 12, { width: 105, align: 'right' });

doc.font('Helvetica').fontSize(9.5).fillColor('#333333').text('CGPA: 7.51', 40, doc.y + 2);
doc.moveDown(0.8);

// BBIT
const y2 = doc.y;
doc.font('Helvetica-Bold').fontSize(10).fillColor('#000000').text('Budge Budge Institute of Technology', 40, y2);
doc.font('Helvetica').fontSize(9.5).fillColor('#000000').text('2021 - 2024', 450, y2, { width: 105, align: 'right' });

doc.font('Helvetica-Oblique').fontSize(9.5).fillColor('#333333').text('Diploma - Computer Science & Engineering', 40, doc.y + 2);
doc.font('Helvetica').fontSize(9.5).fillColor('#333333').text('West Bengal', 450, doc.y - 12, { width: 105, align: 'right' });

doc.font('Helvetica').fontSize(9.5).fillColor('#333333').text('CGPA: 8.1', 40, doc.y + 2);
doc.moveDown(0.8);

// KV ONGC
const y3 = doc.y;
doc.font('Helvetica-Bold').fontSize(10).fillColor('#000000').text('Kendriya Vidyalaya ONGC', 40, y3);
doc.font('Helvetica').fontSize(9.5).fillColor('#000000').text('2020 - 2021', 450, y3, { width: 105, align: 'right' });

doc.font('Helvetica-Oblique').fontSize(9.5).fillColor('#333333').text('Secondary Education (Class X)', 40, doc.y + 2);
doc.font('Helvetica').fontSize(9.5).fillColor('#333333').text('Agartala', 450, doc.y - 12, { width: 105, align: 'right' });

doc.font('Helvetica').fontSize(9.5).fillColor('#333333').text('Percentage: 75%', 40, doc.y + 2);
doc.moveDown(0.8);

// --- PROJECTS ---
drawSectionHeader('PROJECTS');

// Project 1
const yp1 = doc.y;
doc.font('Helvetica-Bold').fontSize(10).fillColor('#000000').text('Smart Crime Analytics Dashboard', 40, yp1);
doc.font('Helvetica-Bold').fontSize(9.5).fillColor('#0066cc').text('|  GitHub', 205, yp1, { link: 'https://github.com/SarajitDas62/crime_analysis_project' });
doc.font('Helvetica').fontSize(9.5).fillColor('#000000').text('2024', 450, yp1, { width: 105, align: 'right' });

doc.font('Helvetica-Oblique').fontSize(9).fillColor('#555555').text('Python  |  Machine Learning  |  Data Visualization  |  Web Dashboard', 40, doc.y + 2);

doc.font('Helvetica').fontSize(9).fillColor('#333333').list([
  'Developed an AI-powered Crime Analytics Dashboard to analyze crime datasets, detect hotspots, and predict crime trends using machine learning algorithms.',
  'Built an interactive web-based dashboard with dynamic visualization, real-time insights, hotspot mapping, and explainable AI predictions for actionable intelligence.'
], { bulletRadius: 2, textIndent: 10 });
doc.moveDown(0.6);

// Project 2
const yp2 = doc.y;
doc.font('Helvetica-Bold').fontSize(10).fillColor('#000000').text('Student Hobby & Club Expansion Analysis', 40, yp2);
doc.font('Helvetica-Bold').fontSize(9.5).fillColor('#0066cc').text('|  GitHub', 242, yp2, { link: 'https://github.com/SarajitDas62/friendlens-streamlit' });
doc.font('Helvetica').fontSize(9.5).fillColor('#000000').text('2025', 450, yp2, { width: 105, align: 'right' });

doc.font('Helvetica-Oblique').fontSize(9).fillColor('#555555').text('Python  |  Pandas  |  Matplotlib  |  Data Analysis', 40, doc.y + 2);

doc.font('Helvetica').fontSize(9).fillColor('#333333').list([
  'Analyzed student hobby data using Python (Pandas/Matplotlib) to identify trends and club expansion opportunities within the college community.',
  'Presented data-driven recommendations supporting strategic club expansion planning and improved student engagement initiatives.'
], { bulletRadius: 2, textIndent: 10 });
doc.moveDown(0.6);

// --- CERTIFICATIONS ---
drawSectionHeader('CERTIFICATIONS');
doc.font('Helvetica').fontSize(9).fillColor('#333333').list([
  'IBM -- Introduction to Artificial Intelligence (AI)  (Mar 2025)',
  'IBM -- Generative AI: Introduction and Applications  (Mar 2025)',
  'IBM -- Generative AI: Prompt Engineering Basics  (Mar 2025)',
  'IBM -- Generative AI: Empowering Modern Education  (Apr 2025)',
  'IBM -- Python for Data Science, AI & Development  (Apr 2025)',
  'Google Cloud -- Introduction to Generative AI  (Apr 2025)',
  'Google Cloud -- Introduction to Responsible AI  (Apr 2025)',
  'Google Cloud -- Introduction to Large Language Models  (Apr 2025)',
  'University of Virginia (Darden School of Business) -- Design Thinking: Insights to Inspiration  (Apr 2025)'
], { bulletRadius: 2, textIndent: 10 });
doc.moveDown(0.6);

// --- TECHNICAL SKILLS ---
drawSectionHeader('TECHNICAL SKILLS');
const ys = doc.y;
doc.font('Helvetica-Bold').fontSize(9).fillColor('#000000').text('Languages:', 40, ys);
doc.font('Helvetica').fontSize(9).fillColor('#333333').text('Python  |  C  |  C++  |  HTML  |  CSS  |  JavaScript', 105, ys);

doc.font('Helvetica-Bold').fontSize(9).fillColor('#000000').text('Frameworks & Libraries:', 40, doc.y + 2);
doc.font('Helvetica').fontSize(9).fillColor('#333333').text('React  |  Django  |  Pandas  |  Matplotlib  |  NumPy', 150, doc.y - 11);

doc.font('Helvetica-Bold').fontSize(9).fillColor('#000000').text('Core Areas:', 40, doc.y + 2);
doc.font('Helvetica').fontSize(9).fillColor('#333333').text('Machine Learning & Data Analytics  |  Web App Development  |  Database Management Systems', 100, doc.y - 11);

doc.font('Helvetica-Bold').fontSize(9).fillColor('#000000').text('Operating Systems:', 40, doc.y + 2);
doc.font('Helvetica').fontSize(9).fillColor('#333333').text('Windows  |  Linux (Ubuntu)  |  Command Line Interface (CLI)', 140, doc.y - 11);
doc.moveDown(0.8);

// --- LANGUAGES ---
drawSectionHeader('LANGUAGES');
doc.font('Helvetica').fontSize(9.5).fillColor('#333333').text(
  'English (Fluent) | Hindi (Fluent) | Bengali (Highly Proficient) | French (Highly Proficient)',
  40,
  doc.y
);

doc.end();

writeStream.on('finish', () => {
  console.log('PDF Resume successfully generated at ./public/resume.pdf');
});
