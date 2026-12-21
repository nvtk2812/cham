export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export interface MotionState {
  systemReducedMotion: boolean;
  userOverride: boolean | null;
}

export interface ReducedMotionMediaQuery {
  matches: boolean;
  addEventListener: (
    type: 'change',
    listener: (event: { matches: boolean }) => void,
  ) => void;
  removeEventListener: (
    type: 'change',
    listener: (event: { matches: boolean }) => void,
  ) => void;
}

// Nguồn sự thật duy nhất cho nhãn nút, aria-pressed và class .is-animated của Rabbit.
export function getEffectiveMotion(state: MotionState): boolean {
  return state.userOverride ?? !state.systemReducedMotion;
}

export function createInitialMotionState(
  systemReducedMotion: boolean,
): MotionState {
  return {
    systemReducedMotion,
    userOverride: null,
  };
}

// Khi người dùng bấm nút: chủ động đảo trạng thái chuyển động hiện tại.
export function toggleUserMotion(state: MotionState): MotionState {
  return {
    ...state,
    userOverride: !getEffectiveMotion(state),
  };
}

// Khi cài đặt hệ thống thay đổi lúc đang mở trang: bỏ override để đồng bộ theo thiết bị.
export function applySystemReducedMotion(
  systemReducedMotion: boolean,
): MotionState {
  return {
    systemReducedMotion,
    userOverride: null,
  };
}

export function getSystemReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

// Đăng ký lắng nghe thay đổi prefers-reduced-motion; trả về hàm hủy cho useEffect.
export function subscribeSystemReducedMotion(
  onChange: (reduced: boolean) => void,
  mediaQuery?: ReducedMotionMediaQuery | null,
): () => void {
  const mql =
    mediaQuery !== undefined
      ? mediaQuery
      : typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia(REDUCED_MOTION_QUERY)
        : null;

  if (!mql) {
    return () => {};
  }

  const handleChange = (event: { matches: boolean }) => {
    onChange(event.matches);
  };

  mql.addEventListener('change', handleChange);
  return () => {
    mql.removeEventListener('change', handleChange);
  };
}
