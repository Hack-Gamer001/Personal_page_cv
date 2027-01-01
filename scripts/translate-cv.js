#!/usr/bin/env node

/**
 * Script para traducir y compilar CVs múltiples idiomas
 * Usa Google Gemini API
 * 
 * Uso:
 *   1. Configurar variable de entorno GOOGLE_API_KEY
 *   2. Ejecutar: node scripts/translate-cv.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// Configuración
const SOURCE_LANG = 'es';
const TARGET_LANGS = ['en', 'pt', 'de', 'it', 'ru', 'zh', 'ja'];
const CV_SOURCE = path.join(__dirname, '../cv/CV_Wilbert_Cardenas_DevOps_AI_IT.tex');
const CV_DIR = path.join(__dirname, '../cv');

// Mapeo de códigos de idioma a nombres para Gemini
const LANG_NAMES = {
  'en': 'inglés',
  'pt': 'portugués',
  'de': 'alemán',
  'it': 'italiano',
  'ru': 'ruso',
  'zh': 'chino',
  'ja': 'japonés'
};

// Mapeo de códigos de idioma a nombres para babel
const BABEL_LANG = {
  'en': 'english',
  'pt': 'portuguese',
  'de': 'german',
  'it': 'italian',
  'ru': 'russian',
  'zh': 'chinese',
  'ja': 'japanese'
};

// Traducir texto usando Google Gemini API
async function translateText(text, targetLang) {
  const apiKey = process.env.GOOGLE_API_KEY;
  
  if (!apiKey) {
    console.warn(`⚠️  GOOGLE_API_KEY no configurada, usando texto original para ${targetLang}`);
    return text;
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${apiKey}`;
  
  const prompt = `Traduce el siguiente texto al ${LANG_NAMES[targetLang]}. Mantén exactamente el mismo formato LaTeX, comandos, llaves, saltos de línea y estructura. SOLO traduce el contenido en español, NO los comandos LaTeX como \\section, \\cventry, \\cvproject, \\skill, \\begin, \\end, \\item, \\textbf, \\textit, \\small, \\color, \\href, etc. Devuelve SOLO el texto traducido, sin explicaciones:

${text}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          role: 'user',
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          temperature: 0.1,
          topK: 1,
          topP: 1,
          maxOutputTokens: 8192,
        }
      })
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, ${errorText}`);
    }
    
    const data = await response.json();
    const translation = data.candidates?.[0]?.content?.parts?.[0]?.text || text;
    return translation.trim();
  } catch (error) {
    console.error(`Error al traducir a ${targetLang}:`, error.message);
    return text;
  }
}

// Extraer y traducir secciones del CV
async function translateCVSections(sourceContent, targetLang) {
  // Primero, reemplazar el idioma de babel
  let translatedContent = sourceContent.replace(
    '\\usepackage[spanish,es-noshorthands,es-nolists]{babel}',
    `\\usepackage[${BABEL_LANG[targetLang]}]{babel}`
  );

  // Traducir título del documento
  translatedContent = translatedContent.replace(
    '% CV ATS - Wilbert Junior Cardenas Alejo (ES)',
    `% CV ATS - Wilbert Junior Cardenas Alejo (${targetLang.toUpperCase()})`
  );

  // Secciones a traducir - usamos una aproximación más granular
  // Traducimos el contenido línea por línea, preservando comandos LaTeX
  
  const lines = translatedContent.split('\n');
  const translatedLines = [];
  
  for (const line of lines) {
    // Detectar si la línea contiene contenido traducible (no solo comandos)
    const trimmed = line.trim();
    
    // Saltar líneas que son solo comandos LaTeX o comentarios
    if (trimmed.startsWith('%') || 
        trimmed.startsWith('\\documentclass') ||
        trimmed.startsWith('\\usepackage') ||
        trimmed.startsWith('\\definecolor') ||
        trimmed.startsWith('\\pagestyle') ||
        trimmed.startsWith('\\setlength') ||
        trimmed.startsWith('\\setlist') ||
        trimmed.startsWith('\\titleformat') ||
        trimmed.startsWith('\\titlespacing') ||
        trimmed.startsWith('\\newcommand') ||
        trimmed.startsWith('\\begin{document}') ||
        trimmed.startsWith('\\end{document}') ||
        trimmed === '' ||
        trimmed.startsWith('\\begin{center}') ||
        trimmed.startsWith('\\end{center}') ||
        trimmed.startsWith('\\begin{itemize}') ||
        trimmed.startsWith('\\end{itemize}') ||
        trimmed.startsWith('\\item') ||
        trimmed.startsWith('\\skill') ||
        trimmed.startsWith('\\cventry') ||
        trimmed.startsWith('\\cvproject') ||
        trimmed.startsWith('\\section{')) {
      translatedLines.push(line);
      continue;
    }
    
    // Si la línea tiene contenido traducible, traducirla
    if (trimmed.length > 0) {
      // Verificar si contiene texto en español (heurística simple)
      const hasSpanish = /[aáeéiíoóuúñü]/i.test(trimmed) && 
                         !/^[\\{}]+$/.test(trimmed) &&
                         !trimmed.match(/^https?:\/\//);
      
      if (hasSpanish) {
        const translated = await translateText(trimmed, targetLang);
        // Preservar la indentación original
        const indent = line.match(/^(\s*)/)[1];
        translatedLines.push(indent + translated);
      } else {
        translatedLines.push(line);
      }
    } else {
      translatedLines.push(line);
    }
  }
  
  return translatedLines.join('\n');
}

// Compilar CV con XeLaTeX
function compileTex(texFile) {
  try {
    console.log(`  Compilando ${path.basename(texFile)}...`);
    execSync(`xelatex -interaction=nonstopmode -halt-on-error ${path.basename(texFile)}`, {
      cwd: CV_DIR,
      stdio: 'pipe'
    });
    execSync(`xelatex -interaction=nonstopmode -halt-on-error ${path.basename(texFile)}`, {
      cwd: CV_DIR,
      stdio: 'pipe'
    });
    
    const pdfName = path.basename(texFile, '.tex') + '.pdf';
    console.log(`  ✓ Generado: ${pdfName}`);
    return true;
  } catch (error) {
    console.error(`  ✗ Error compilando ${texFile}:`, error.message);
    return false;
  }
}

// Main
async function main() {
  console.log('=== Generador de CVs Multilingüe con Google Gemini ===\n');
  
  // Leer CV fuente
  if (!fs.existsSync(CV_SOURCE)) {
    console.error('✗ Archivo fuente no encontrado:', CV_SOURCE);
    process.exit(1);
  }
  
  const sourceContent = fs.readFileSync(CV_SOURCE, 'utf8');
  console.log(`✓ Leído CV fuente: ${path.basename(CV_SOURCE)}\n`);
  
  // Compilar CV en español (el original)
  console.log('Compilando CV en español (fuente)...');
  const spanishTex = path.join(CV_DIR, 'CV_Wilbert_Cardenas_DevOps_AI_IT.tex');
  if (compileTex(spanishTex)) {
    // Renombrar el PDF generado
    const spanishPdf = path.join(CV_DIR, 'CV_Wilbert_Cardenas_DevOps_AI_IT.pdf');
    const spanishPdfFinal = path.join(CV_DIR, 'CV_Wilbert_Cardenas_DevOps_AI_IT_es.pdf');
    if (fs.existsSync(spanishPdf)) {
      fs.copyFileSync(spanishPdf, spanishPdfFinal);
      console.log(`✓ CV_Wilbert_Cardenas_DevOps_AI_IT_es.pdf generado\n`);
    }
  }
  
  // Generar y compilar CVs para otros idiomas
  console.log('Generando CVs para otros idiomas...\n');
  for (const lang of TARGET_LANGS) {
    console.log(`${lang.toUpperCase()}:`);
    
    const targetTex = path.join(CV_DIR, `CV_Wilbert_Cardenas_DevOps_AI_IT_${lang}.tex`);
    const targetPdf = path.join(CV_DIR, `CV_Wilbert_Cardenas_DevOps_AI_IT_${lang}.pdf`);
    
    // Traducir y guardar
    if (!fs.existsSync(targetTex)) {
      console.log(`  Generando traducción...`);
      const translatedContent = await translateCVSections(sourceContent, lang);
      fs.writeFileSync(targetTex, translatedContent, 'utf8');
      console.log(`  ✓ Creado: CV_Wilbert_Cardenas_DevOps_AI_IT_${lang}.tex`);
    } else {
      console.log(`  Archivo .tex ya existe, saltando traducción`);
    }
    
    // Compilar
    if (fs.existsSync(targetTex)) {
      compileTex(targetTex);
      console.log(`  ✓ CV_Wilbert_Cardenas_DevOps_AI_IT_${lang}.pdf listo\n`);
    }
  }
  
  console.log('=== Proceso completado ===');
  console.log('\nPDFs generados en cv/:');
  console.log('  ✓ CV_Wilbert_Cardenas_DevOps_AI_IT_es.pdf (español - fuente)');
  TARGET_LANGS.forEach(lang => {
    console.log(`  ✓ CV_Wilbert_Cardenas_DevOps_AI_IT_${lang}.pdf (${lang.toUpperCase()})`);
  });
}

main().catch(console.error);