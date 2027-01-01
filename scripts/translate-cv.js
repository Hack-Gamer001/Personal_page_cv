#!/usr/bin/env node

/**
 * Script para traducir y compilar CVs múltiples idiomas
 * Usa Google Gemini API (compatible con Google Cloud Translation API)
 * 
 * Uso:
 *   1. Configurar variable de entorno GOOGLE_API_KEY
 *   2. Ejecutar: node scripts/translate-cv.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const https = require('https');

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

// Traducir texto usando Google Gemini API
async function translateText(text, targetLang) {
  const apiKey = process.env.GOOGLE_API_KEY;
  
  if (!apiKey) {
    console.warn(`⚠️  GOOGLE_API_KEY no configurada, usando texto original para ${targetLang}`);
    return text;
  }

  const endpoint = `generativelanguage.googleapis.com`;
  const path = `/v1/models/gemini-pro:generateContent?key=${apiKey}`;
  
  const prompt = `Traduce al ${LANG_NAMES[targetLang]} el siguiente texto. Mantén exactamente el mismo formato LaTeX, comandos, llaves, saltos de línea y estructura. SOLO traduce el contenido en español, NO los comandos LaTeX como \\section, \\cventry, \\cvproject, \\skill, \\begin, \\end, \\item, \\textbf, \\textit, \\small, \\color, \\href, etc. Devuelve SOLO el texto traducido:

${text}`;

  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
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
    });

    const options = {
      hostname: endpoint,
      path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          const translation = json.candidates?.[0]?.content?.parts?.[0]?.text || text;
          resolve(translation.trim());
        } catch (e) {
          resolve(text);
        }
      });
    });

    req.on('error', (e) => {
      console.error(`Error al traducir a ${targetLang}:`, e.message);
      resolve(text);
    });

    req.write(data);
    req.end();
  });
}

// Compilar CV con XeLaTeX
function compileTex(texFile) {
  try {
    console.log(`  Compilando ${path.basename(texFile)}...`);
    execSync(`xelatex -interaction=nonstopmode -halt-on-error ${path.basename(texFile)}`, {
      cwd: __dirname,
      stdio: 'pipe'
    });
    execSync(`xelatex -interaction=nonstopmode -halt-on-error ${path.basename(texFile)}`, {
      cwd: __dirname,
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
  
  console.log('=== Proceso completado ===');
  console.log('\nPDFs generados en cv/:');
  console.log('  ✓ CV_Wilbert_Cardenas_DevOps_AI_IT_es.pdf (español - fuente)');
  TARGET_LANGS.forEach(lang => {
    console.log(`  ⚠ CV_Wilbert_Cardenas_DevOps_AI_IT_${lang}.pdf (${lang.toUpperCase()}) - Usar placeholder hasta traducción`);
  });
}

main().catch(console.error);