// API route para servir PDFs del CV
// Este endpoint sirve los archivos PDF desde el disco del servidor
// evitando problemas con la configuración de Vercel

import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

// Mapeo de locale a archivo PDF
const CV_FILES: Record<string, string> = {
  es: "CV_Wilbert_Cardenas_DevOps_AI_IT_es.pdf",
  en: "CV_Wilbert_Cardenas_DevOps_AI_IT_en.pdf",
  pt: "CV_Wilbert_Cardenas_DevOps_AI_IT_pt.pdf",
  de: "CV_Wilbert_Cardenas_DevOps_AI_IT_de.pdf",
  it: "CV_Wilbert_Cardenas_DevOps_AI_IT_it.pdf",
  ru: "CV_Wilbert_Cardenas_DevOps_AI_IT_ru.pdf",
  zh: "CV_Wilbert_Cardenas_DevOps_AI_IT_zh.pdf",
  ja: "CV_Wilbert_Cardenas_DevOps_AI_IT_ja.pdf",
};

// Idiomas válidos
const VALID_LOCALES = ["es", "en", "pt", "de", "it", "ru", "zh", "ja"] as const;
type ValidLocale = (typeof VALID_LOCALES)[number];

function isValidLocale(locale: string): locale is ValidLocale {
  return VALID_LOCALES.includes(locale as ValidLocale);
}

export async function GET(request: NextRequest) {
  try {
    // Obtener el locale de la URL: /api/cv?locale=es
    const { searchParams } = new URL(request.url);
    const localeParam = searchParams.get("locale");
    
    // Validar el locale
    const locale: ValidLocale = (localeParam && isValidLocale(localeParam)) 
      ? localeParam 
      : "es";
    
    const pdfName = CV_FILES[locale] as string;
    const pdfPath = join(process.cwd(), "public", "cv", pdfName);
    
    // Verificar si el archivo existe
    if (!existsSync(pdfPath)) {
      return NextResponse.json(
        { error: "CV file not found", locale, pdfName },
        { status: 404 }
      );
    }
    
    // Leer el archivo PDF
    const pdfBuffer = await readFile(pdfPath);
    
    // Retornar el PDF con los headers correctos
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${pdfName}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Length": pdfBuffer.length.toString(),
      },
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("[cv] Error al servir PDF:", error);
    return NextResponse.json(
      { error: "Internal server error", message: String(error) },
      { status: 500 }
    );
  }
}

// Permitir preflight para CORS
export async function OPTIONS(): Promise<Response> {
  // Esta función responde a preflight CORS y no necesita await
  // porque NextResponse ya devuelve una promesa
  return NextResponse.json(
    null,
    {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    }
  );
}