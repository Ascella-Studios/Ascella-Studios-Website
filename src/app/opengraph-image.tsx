import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Ascella Studios - Software, built carefully';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const geist = (weight: 'Regular' | 'Bold') =>
  readFileSync(join(process.cwd(), `node_modules/geist/dist/fonts/geist-sans/Geist-${weight}.ttf`));

export default async function Image() {
  const mark = `data:image/svg+xml;base64,${readFileSync(
    join(process.cwd(), 'public/brand/ascella-mark.svg')
  ).toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          background: '#0A0F1E',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 88px',
          fontFamily: 'Geist',
          borderTop: '8px solid #38BDF8',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <img src={mark} width={88} height={88} alt="" />
          <span style={{ fontSize: '56px', fontWeight: 700, color: '#F1F5F9', letterSpacing: '-1.5px' }}>
            Ascella Studios
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '64px', fontWeight: 700, color: '#F1F5F9', letterSpacing: '-2px', lineHeight: 1.1 }}>
            Software, built carefully.
          </span>
          <span style={{ fontSize: '30px', color: '#94A3B8', marginTop: '24px' }}>
            Our own apps, plus websites and software for clients.
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '22px', color: '#94A3B8' }}>
          <span>The consumer apps studio of Frontier Forge Technologies</span>
          <span>ascellastudios.com</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Geist', data: geist('Regular'), weight: 400, style: 'normal' },
        { name: 'Geist', data: geist('Bold'), weight: 700, style: 'normal' },
      ],
    }
  );
}
