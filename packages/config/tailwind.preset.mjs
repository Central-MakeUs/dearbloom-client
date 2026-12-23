/**
 * DearBloom 공통 Tailwind 프리셋 (Figma 디자인 시스템 반영)
 *
 * 헥사코드 직접 사용 금지 — 이 파일 안에서만 정의하고, 코드에서는 토큰 클래스(예: text-primary, bg-neutral-100)를 사용하세요.
 */

/* eslint-disable no-restricted-syntax -- 디자인 토큰 정의는 이 파일에서만 허용 */

import tailwindcssAnimate from 'tailwindcss-animate';

// Figma 최종 컬러 시스템: primary 6단계(50~500) + hover. 채도 미세 조정 반영.
const primary = {
  50: '#EEF3F0',
  100: '#E5EBE8',
  200: '#C9D9D1',
  300: '#A6C9B7',
  400: '#7AB898',
  500: '#296A48', // Primary (DEFAULT) — Figma 브랜드 그린(primary/primary)
  DEFAULT: '#296A48',
  hover: '#245E40', // 버튼 hover/pressed 상태
};

const neutral = {
  0: '#FFFFFF',
  100: '#F8F8F8',
  200: '#EAEAEA',
  300: '#D9D9D9',
  400: '#BDBDBD',
  500: '#9A9A9A',
  600: '#767676',
  700: '#5A5A5A',
  800: '#3F3F3F',
  900: '#2A2A2A',
  950: '#1F1F1F',
};

/** 꽃잎(포인트) 표시용 — 작가 모집 랜딩의 꽃잎 아이콘·차감 수치 */
const petal = {
  DEFAULT: '#E9A5B4',
  ink: '#8C3A4E',
};

const semantic = {
  error: '#EC4141',
  danger: '#EA0E2F',
  success: '#0CC76C',
};

const profile = {
  green: primary[200],
  grey: '#C9CFCF',
  brown: '#D2CFCF',
  blue: '#C9D1DD',
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [],
  theme: {
    extend: {
      colors: {
        primary,
        // 작가 사전등록 페이지의 그라데이션과 배경색
        artist: {
          forest: {
            0: '#153D2E',
            50: '#1B4A35',
            100: '#21553B',
            150: '#347851',
            200: '#427E57',
            250: '#638B71',
            300: '#6FA887',
            350: '#9CC6A8',
            400: '#B1D5B9',
            450: '#B9D9C1',
          },
          sage: {
            0: '#3E5E49',
            50: '#527461',
            100: '#64766C',
            150: '#657D6D',
            200: '#738479',
            250: '#809286',
            300: '#91A195',
            350: '#9AA69E',
            400: '#B4C0B7',
            450: '#BFD4C6',
            500: '#CBDED0',
          },
          mist: {
            0: '#D6E7D9',
            50: '#DCE6DE',
            100: '#DCEEE2',
            150: '#DFEBE3',
            200: '#E5ECE7',
            250: '#EAF3EB',
            300: '#EDF5EE',
            350: '#F4F8F5',
            400: '#F8FBF8',
            450: '#FAFCFB',
          },
          glow: {
            0: '#082417',
            50: '#234D2D',
            100: '#9BD2B3',
            150: '#A5CFAF',
            200: '#B9D79B',
            250: '#D9E8B9',
          },
        },
        petal,
        neutral,
        profile,
        ...semantic,
      },
      fontFamily: {
        sans: [
          'Pretendard',
          'Pretendard Variable',
          'system-ui',
          'Apple SD Gothic Neo',
          'sans-serif',
        ],
      },
      // Figma 최종 폰트 시스템(Pretendard). 볼드 2종(head-1, body-3) 추가 + 자간 조정.
      fontSize: {
        // Head — 140% line-height
        'head-1': ['20px', { lineHeight: '1.4em', letterSpacing: '-0.015em', fontWeight: '700' }], // Head1_b_20
        'head-2': ['20px', { lineHeight: '1.4em', letterSpacing: '-0.015em', fontWeight: '600' }], // Head2_sb_20
        // Head3_sb_16 — Figma 에 자간 값이 없어 0. (Head1/Head2 만 자간을 가진다)
        'head-3': ['16px', { lineHeight: '1.5em', fontWeight: '600' }],
        // Body — 150%
        'body-1': ['16px', { lineHeight: '1.5em', fontWeight: '500' }], // Body1_m_16
        'body-2': ['16px', { lineHeight: '1.5em', fontWeight: '400' }], // Body2_r_16
        'body-3': ['14px', { lineHeight: '1.5em', letterSpacing: '-0.005em', fontWeight: '700' }], // Body3_b_14
        'body-4': ['14px', { lineHeight: '1.5em', letterSpacing: '-0.005em', fontWeight: '600' }], // Body4_sb_14
        'body-5': ['14px', { lineHeight: '1.5em', fontWeight: '500' }], // Body5_m_14
        'body-6': ['14px', { lineHeight: '1.5em', fontWeight: '400' }], // Body6_r_14
        // Caption — 150%
        'caption-1': ['12px', { lineHeight: '1.5em', fontWeight: '500' }], // Caption1_m_12
        'caption-2': ['12px', { lineHeight: '1.5em', fontWeight: '400' }], // Caption2_r_12
        'caption-3': ['11px', { lineHeight: '1.5em', fontWeight: '400' }], // Caption3_r_11
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        elevation: '0px 4px 20px 0px rgba(0, 0, 0, 0.1)',
      },
      spacing: {
        // PC(lg 이상) 상단 GNB(TopNav) 높이. 고정 헤더·sticky 요소는 `lg:with-gnb:top-gnb` 로 이 아래에 붙습니다.
        gnb: '64px',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [
    tailwindcssAnimate,
    // `with-gnb:` — 페이지에 PC GNB(TopNav, data-top-nav)가 있을 때만 적용. GNB 를 안 띄우는
    // 화면(로그인·온보딩 등)에선 고정 헤더가 그대로 top-0 에 남도록 lg: 와 함께 씁니다.
    ({ addVariant }) => addVariant('with-gnb', 'html:has([data-top-nav]) &'),
  ],
};
