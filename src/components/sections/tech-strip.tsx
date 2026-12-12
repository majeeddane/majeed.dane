'use client';

const items: [string, string][] = [
  ['Photoshop', '#C9A84C'], ['Illustrator', '#C9A84C'], ['Canva', '#C9A84C'],
  ['Brand Identity', '#C9A84C'], ['Motion Graphics', '#C9A84C'], ['Social Media Ads', '#C9A84C'],
  ['Web Design', '#2DD4BF'], ['Company Profiles', '#2DD4BF'], ['Exhibitions', '#2DD4BF'], ['AI-assisted Web', '#2DD4BF'],
];

export default function TechStrip() {
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label="Skills and tools">
      <div className="marquee-track">
        {row.map(([name, c], i) => (
          <span key={i} className="marquee-item">
            <i style={{ background: c }} />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
