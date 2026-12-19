import { useState } from 'react';
import { Rabbit, type BlanketColor } from './Rabbit';

interface TemplateItem {
  id: 'G001';
  version: 1;
  name: string;
  defaultBlanket: BlanketColor;
}

// Danh sách mẫu đặt ngay trong mã nguồn (mục 03: thêm mẫu mới bằng cách sửa danh sách này).
const TEMPLATES: readonly TemplateItem[] = [
  {
    id: 'G001',
    version: 1,
    name: 'Thỏ ngủ',
    defaultBlanket: 'blanket_blue',
  },
];

export function App() {
  // Nơi lưu mẫu đang được chọn: null = đang ở kho mẫu, 'G001' = đang xem cảnh Thỏ ngủ.
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedTemplate =
    TEMPLATES.find((item) => item.id === selectedId) ?? null;

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="brand">Chạm</h1>
      </header>

      <main className="page-main">
        {selectedTemplate === null ? (
          <section aria-labelledby="gallery-heading">
            <h2 id="gallery-heading" className="section-title">
              Chọn một mẫu quà
            </h2>

            <ul className="template-grid">
              {TEMPLATES.map((template) => (
                <li key={template.id}>
                  {/* Dùng <button> gốc để cả chuột lẫn phím Tab + Enter đều chọn được */}
                  <button
                    type="button"
                    className="template-card"
                    onClick={() => setSelectedId(template.id)}
                  >
                    <span className="template-thumb">
                      <Rabbit blanket={template.defaultBlanket} decorative />
                    </span>
                    <span className="template-meta">
                      <span className="template-name">{template.name}</span>
                      <span className="template-code">
                        {template.id} · v{template.version}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section className="scene-view" aria-labelledby="scene-heading">
            <div className="scene-bar">
              <button
                type="button"
                className="back-button"
                onClick={() => setSelectedId(null)}
              >
                ← Về kho mẫu
              </button>
            </div>

            <h2 id="scene-heading" className="section-title">
              {selectedTemplate.name}
            </h2>

            <div className="scene-stage">
              <Rabbit blanket={selectedTemplate.defaultBlanket} />
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
