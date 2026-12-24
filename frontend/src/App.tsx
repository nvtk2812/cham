import { useEffect, useState } from 'react';
import { Rabbit, type BlanketColor } from './Rabbit';
import { analyzeMessage, MESSAGE_LIMIT } from './message';
import {
  applySystemReducedMotion,
  createInitialMotionState,
  getEffectiveMotion,
  getSystemReducedMotion,
  subscribeSystemReducedMotion,
  toggleUserMotion,
  type MotionState,
} from './motion';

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
  // Giữ nguyên bản gõ. Chỉ dùng lời đã chuẩn hóa để xem trước và đếm.
  const [draft, setDraft] = useState('');
  const [hasEdited, setHasEdited] = useState(false);
  const message = analyzeMessage(draft);
  const showError = hasEdited && message.error !== null;
  // Nguồn sự thật duy nhất cho chuyển động: mặc định theo thiết bị, tự đồng bộ khi OS đổi.
  const [motionState, setMotionState] = useState<MotionState>(() =>
    createInitialMotionState(getSystemReducedMotion()),
  );

  useEffect(() => {
    return subscribeSystemReducedMotion((reduced) => {
      setMotionState(applySystemReducedMotion(reduced));
    });
  }, []);

  const motionEnabled = getEffectiveMotion(motionState);
  const selectedTemplate =
    TEMPLATES.find((item) => item.id === selectedId) ?? null;

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="brand">Chạm</h1>
        <p className="demo-note">Bản thử trên máy — chưa có nút gửi quà.</p>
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
                      <Rabbit
                        blanket={template.defaultBlanket}
                        decorative
                        animated={false}
                      />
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
                className="action-button"
                onClick={() => setSelectedId(null)}
              >
                ← Về kho mẫu
              </button>
              <button
                type="button"
                className="action-button"
                aria-pressed={motionEnabled}
                onClick={() => setMotionState((prev) => toggleUserMotion(prev))}
              >
                {motionEnabled ? 'Chuyển động: Bật' : 'Chuyển động: Tắt'}
              </button>
            </div>

            <h2 id="scene-heading" className="section-title">
              {selectedTemplate.name}
            </h2>

            <div className="scene-stage">
              <Rabbit
                blanket={selectedTemplate.defaultBlanket}
                animated={motionEnabled}
              />
              {message.text && <p className="scene-message">{message.text}</p>}
            </div>

            <div className="message-editor">
              <div className="message-heading">
                <label htmlFor="gift-message">Lời nhắn của bạn</label>
                <span id="message-count">{message.count}/{MESSAGE_LIMIT} ký tự</span>
              </div>
              <textarea
                id="gift-message"
                rows={3}
                placeholder="Mai thi rồi, ngủ sớm nha thỏ…"
                value={draft}
                onChange={(event) => {
                  setDraft(event.target.value);
                  setHasEdited(true);
                }}
                onBlur={() => setHasEdited(true)}
                aria-invalid={showError}
                aria-describedby="message-count message-help"
              />
              <p id="message-help" aria-live="polite">
                {showError
                  ? message.error === 'empty'
                    ? 'Hãy nhập lời nhắn cho người nhận.'
                    : `Lời nhắn vượt ${message.count - MESSAGE_LIMIT} ký tự. Hãy rút ngắn lại.`
                  : 'Lời nhắn sẽ hiện ngay bên dưới chú thỏ.'}
              </p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
