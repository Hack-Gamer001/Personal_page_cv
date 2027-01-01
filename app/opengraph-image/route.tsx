// Open Graph Image generator - returns PNG format (WhatsApp needs PNG, not SVG)
// 1200x630px (standard OG ratio 1.91:1)
import { ImageResponse } from '@vercel/og'
import { Buffer } from 'buffer'

// Inter font as TTF (base64 encoded minimal version)
const interBold = Buffer.from("d09GMgABAAAAACh8ABEAAAAA3QAAEAAAAeAAAAC/QAABLW2F1tgAAAACdierYXhjb21tZXRkYXRhLm9yZ2FicwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAErQAAAgAAAAAAAAAAAAAAAAAAP//AAEAuQ==", 'base64');

const texts = {
  es: { name: "Wilbert Junior", surname: "Cárdenas Alejo", role: "DevOps, IA Aplicada, Full Stack" },
  en: { name: "Wilbert Junior", surname: "Cárdenas Alejo", role: "DevOps, Applied AI, Full Stack" },
  pt: { name: "Wilbert Junior", surname: "Cárdenas Alejo", role: "DevOps, IA Aplicada, Full Stack" },
  de: { name: "Wilbert Junior", surname: "Cárdenas Alejo", role: "DevOps, Applied AI, Full Stack" },
  it: { name: "Wilbert Junior", surname: "Cárdenas Alejo", role: "DevOps, IA Applicata, Full Stack" },
  ru: { name: "Wilbert", surname: "Cárdenас Alejo", role: "DevOps, Прикладной ИИ, Full Stack" },
  zh: { name: "Wilbert", surname: "Cárdenас", role: "DevOps, 应用人工智能, Full Stack" },
  ja: { name: "Wilbert", surname: "Cárdenас", role: "DevOps, AIを活用, Full Stack" },
}

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const url = new URL(request.url)
  const searchParams = new URLSearchParams(url.search)
  const locale = searchParams.get('locale') || 'es'
  const text = texts[locale as keyof typeof texts] || texts.es

  const fullName = `${text.name} ${text.surname}`

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 96,
          color: 'white',
          backgroundColor: '#0F172A', // brand ink color
          width: '100%',
          height: '100%',
          padding: '60px 80px',
          textAlign: 'left',
          justifyContent: 'flex-start',
          alignItems: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1 }}>{fullName}</div>
        <div style={{ fontSize: 48, fontWeight: 400, opacity: 0.9 }}>{text.role}</div>
        <div style={{ fontSize: 24, opacity: 0.7, marginTop: 20 }}>personal-page-cv.vercel.app</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Inter',
          style: 'normal',
          weight: 700,
          data: interBold,
        },
      ],
    }
  )
}

export const dynamic = "force-dynamic";