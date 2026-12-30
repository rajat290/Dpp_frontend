import { ImageResponse } from 'next/og';

export const alt = 'FibraTrace: product data and Digital Product Passports for manufacturers';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, color: '#fff', background: '#2f3e46' }}>
        <div style={{ display: 'flex', fontSize: 36, fontWeight: 700 }}>FibraTrace</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 68, fontWeight: 700, lineHeight: 1.12 }}>
          <span>Supply chain data you can</span>
          <span style={{ color: '#cad2c5' }}>put in front of a buyer.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#84a98c' }}>Supplier data · Evidence · Digital Product Passports</div>
      </div>
    ),
    size,
  );
}
