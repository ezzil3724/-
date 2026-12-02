import type { CSSProperties } from 'react';
import { ProductsSlider } from '@salla.sa/twilight-theme-engine/components/home';

type MadarSettings = { headline?: string; description?: string };
const title = 'لكل حضورٍ أثرٌ من عطر';
const description = 'طبقات من الأخشاب والزهور والحمضيات. اختر العطر الذي يشبهك.';
const style = { '--accent': '#4b201f' } as CSSProperties;

export function MadarHome({ data }: { data: MadarSettings }) {
  return (
    <div className="madar" dir="rtl" style={style}>
      <section className="hero" aria-label="دار مدار">
        <div className="intro">
          <span className="tag">دار عطور</span>
          <h1>{data.headline || title}</h1>
          <p>{data.description || description}</p>
          <a className="pill primary" href="#madar-salla-products">اكتشف المجموعة</a>
        </div>
        <div className="hero-gallery" aria-hidden="true">
          {[1, 0, 2].map(tile => <div className={'photo tile-' + tile} key={tile} />)}
        </div>
      </section>
      <div className="section" id="madar-salla-products">
        <ProductsSlider data={{ products: { source: 'latest' }, title: 'مجموعة مدار' }} />
      </div>
    </div>
  );
}
