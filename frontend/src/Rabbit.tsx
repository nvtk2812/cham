// Hai màu chăn hợp lệ của mẫu G001 phiên bản 1 (theo BR-008).
export type BlanketColor = 'blanket_blue' | 'blanket_purple';

interface RabbitProps {
  blanket: BlanketColor;
  // Khi đặt làm ảnh thu nhỏ trong nút thẻ (đã có chữ "Thỏ ngủ"),
  // đánh dấu decorative = true để trình đọc màn hình không đọc lặp.
  decorative?: boolean;
  // Bật nhịp thở nhẹ cho cảnh chính; ảnh thu nhỏ trong kho mặc định giữ tĩnh.
  animated?: boolean;
}

interface BlanketPalette {
  main: string;
  fold: string;
  trim: string;
  label: string;
}

const BLANKET_PALETTES: Record<BlanketColor, BlanketPalette> = {
  blanket_blue: {
    main: '#5b8def',
    fold: '#8ab4ff',
    trim: '#dbe8ff',
    label: 'Thỏ ngủ đắp chăn xanh',
  },
  blanket_purple: {
    main: '#8b6ce8',
    fold: '#b59cf5',
    trim: '#ece5ff',
    label: 'Thỏ ngủ đắp chăn tím',
  },
};

// Cảnh G001 v1 vẽ bằng SVG gốc (tự làm, không dùng ảnh ngoài — theo BR-011).
export function Rabbit({
  blanket,
  decorative = false,
  animated = true,
}: RabbitProps) {
  const palette = BLANKET_PALETTES[blanket];
  const sceneClass = animated ? 'rabbit-scene is-animated' : 'rabbit-scene';

  return (
    <svg
      className={sceneClass}
      viewBox="0 0 320 220"
      focusable="false"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : palette.label}
      aria-hidden={decorative ? true : undefined}
    >
      {/* Nền trời đêm dịu */}
      <rect x="0" y="0" width="320" height="220" rx="20" fill="#18223d" />

      {/* Trăng khuyết */}
      <circle cx="258" cy="52" r="22" fill="#fde68a" />
      <circle cx="267" cy="46" r="19" fill="#18223d" />

      {/* Vài ngôi sao nhỏ */}
      <circle cx="52" cy="44" r="2.2" fill="#fef3c7" opacity="0.9" />
      <circle cx="96" cy="30" r="1.6" fill="#fef3c7" opacity="0.7" />
      <circle cx="148" cy="42" r="2" fill="#fef3c7" opacity="0.8" />
      <circle cx="204" cy="32" r="1.5" fill="#fef3c7" opacity="0.65" />
      <circle cx="70" cy="78" r="1.4" fill="#fef3c7" opacity="0.6" />

      {/* Mặt đệm êm */}
      <ellipse cx="160" cy="186" rx="122" ry="20" fill="#253256" />

      {/* Gối */}
      <rect x="64" y="132" width="76" height="36" rx="16" fill="#f5ede0" />
      <rect x="70" y="138" width="64" height="10" rx="5" fill="#fffaf0" opacity="0.6" />

      {/* Tai thỏ rủ xuống gối */}
      <ellipse
        cx="94"
        cy="118"
        rx="24"
        ry="9"
        transform="rotate(-14 94 118)"
        fill="#f8fafc"
      />
      <ellipse
        cx="94"
        cy="118"
        rx="16"
        ry="4.5"
        transform="rotate(-14 94 118)"
        fill="#f7c8d0"
      />
      <ellipse
        cx="102"
        cy="108"
        rx="25"
        ry="9.5"
        transform="rotate(-24 102 108)"
        fill="#ffffff"
      />
      <ellipse
        cx="102"
        cy="108"
        rx="16"
        ry="4.5"
        transform="rotate(-24 102 108)"
        fill="#f9d2d9"
      />

      {/* Đầu thỏ */}
      <circle cx="122" cy="134" r="26" fill="#ffffff" />

      {/* Mắt nhắm ngủ */}
      <path
        d="M114 134 Q119 139 124 134"
        fill="none"
        stroke="#334155"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Má hồng và mũi nhỏ */}
      <ellipse cx="111" cy="141" rx="4.5" ry="2.8" fill="#fda4af" opacity="0.65" />
      <ellipse cx="131" cy="139" rx="2.8" ry="2" fill="#f472b6" />

      {/* Nhóm chăn và tay thỏ phập phồng nhẹ theo nhịp thở */}
      <g className="rabbit-breathe">
        {/* Chăn phủ thân thỏ — đổi màu theo prop blanket */}
        <path
          d="M132 126 C158 112 222 114 246 144 C254 154 252 178 240 182 L126 182 C120 174 122 140 132 126 Z"
          fill={palette.main}
        />

        {/* Viền gấp đầu chăn */}
        <path
          d="M132 126 C144 120 156 122 162 132 C156 148 152 166 152 182 L126 182 C120 174 122 140 132 126 Z"
          fill={palette.fold}
        />
        <path
          d="M158 131 C153 147 149 165 149 182"
          fill="none"
          stroke={palette.trim}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Bàn tay thỏ gác nhẹ lên mép chăn */}
        <ellipse cx="144" cy="146" rx="8" ry="5.5" fill="#ffffff" />
      </g>

      {/* Chữ Zzz nhỏ báo hiệu đang ngủ */}
      <g className="rabbit-zzz">
        <text
          x="156"
          y="94"
          fill="#e2e8f0"
          fontSize="14"
          fontWeight="600"
          fontFamily="system-ui, sans-serif"
          opacity="0.85"
        >
          z
        </text>
        <text
          x="170"
          y="80"
          fill="#e2e8f0"
          fontSize="18"
          fontWeight="600"
          fontFamily="system-ui, sans-serif"
          opacity="0.7"
        >
          Z
        </text>
      </g>
    </svg>
  );
}
