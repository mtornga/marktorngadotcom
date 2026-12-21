import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';

export const runtime = 'edge';

const STREAM_THEMES = {
  ai: {
    code: '01 / AI ENGINEERING',
    bg: 'linear-gradient(135deg, #1A2B4A 0%, #476285 52%, #A9733F 100%)',
    swatches: ['#1A2B4A', '#476285', '#B2B4AF', '#CCA371', '#A9733F'],
    accent: '#2E4B72',
  },
  stl: {
    code: '01 / ST. LOUIS AI',
    bg: 'linear-gradient(135deg, #1A2B4A 0%, #476285 52%, #A9733F 100%)',
    swatches: ['#1A2B4A', '#476285', '#B2B4AF', '#CCA371', '#A9733F'],
    accent: '#2E4B72',
  },
  county: {
    code: '02 / ST. LOUIS COUNTY DATA',
    bg: 'linear-gradient(135deg, #0A1A24 0%, #173C4A 45%, #3E767E 78%, #86B1AC 100%)',
    swatches: ['#0A1A24', '#173C4A', '#3E767E', '#86B1AC', '#C8D5C7'],
    accent: '#173C4A',
  },
  civic: {
    code: '02 / ST. LOUIS COUNTY DATA',
    bg: 'linear-gradient(135deg, #0A1A24 0%, #173C4A 45%, #3E767E 78%, #86B1AC 100%)',
    swatches: ['#0A1A24', '#173C4A', '#3E767E', '#86B1AC', '#C8D5C7'],
    accent: '#173C4A',
  },
  'deer-ai': {
    code: '03 / MAWKIN',
    bg: 'linear-gradient(135deg, #08130F 0%, #15332F 48%, #51664D 80%, #A5A36E 100%)',
    swatches: ['#08130F', '#15332F', '#51664D', '#A5A36E', '#E3D7A4'],
    accent: '#15332F',
  },
  writing: {
    code: '04 / WRITING',
    bg: 'linear-gradient(135deg, #1A2B4A 0%, #476285 65%, #B2B4AF 100%)',
    swatches: ['#1A2B4A', '#476285', '#B2B4AF', '#CCA371', '#A9733F'],
    accent: '#476285',
  },
} as const;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get('title') || 'Mark Tornga').slice(0, 120);
  const subtitle = (
    searchParams.get('subtitle') ||
    'Production AI systems, St. Louis County data research, and autonomous wildlife-deterrence hardware.'
  ).slice(0, 180);
  // 'mawkin' is the public name of the 'deer-ai' workstream key; 'roving-ward' was its short-lived predecessor.
  const requestedStream = searchParams.get('stream') || 'ai';
  const rawStream = (
    requestedStream === 'mawkin' || requestedStream === 'roving-ward' ? 'deer-ai' : requestedStream
  ) as keyof typeof STREAM_THEMES;
  const theme = STREAM_THEMES[rawStream] || STREAM_THEMES.ai;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          backgroundColor: '#F6F4EE',
          color: '#0A1633',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            width: '96px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {theme.swatches.map((hex) => (
            <div
              key={hex}
              style={{
                flex: 1,
                backgroundColor: hex,
                display: 'flex',
                alignItems: 'flex-end',
                padding: '8px',
                fontSize: '11px',
                fontFamily: 'monospace',
                color: '#FFFFFF',
              }}
            >
              {hex}
            </div>
          ))}
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '48px 56px',
            borderLeft: '2px solid #0A1633',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                height: '18px',
                width: '100%',
                backgroundImage: theme.bg,
              }}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '18px',
                fontFamily: 'monospace',
                letterSpacing: '2px',
                color: '#475468',
              }}
            >
              <span>{theme.code}</span>
              <span>ST. LOUIS, MO</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div
              style={{
                fontSize: title.length > 58 ? '46px' : '58px',
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: '#0A1633',
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: '24px',
                lineHeight: 1.4,
                color: '#475468',
                maxWidth: '920px',
              }}
            >
              {subtitle}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: '2px solid #0A1633',
              paddingTop: '20px',
              fontFamily: 'monospace',
              fontSize: '18px',
              color: '#0A1633',
            }}
          >
            <span style={{ fontWeight: 700 }}>MARK TORNGA · ST. LOUIS, MO</span>
            <span style={{ color: theme.accent, fontWeight: 700 }}>marktornga.com</span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
