'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  ARTIST_UNIVERSITY_MAX,
  universityDisplayName,
  type UniversitySummary,
} from '@dearbloom/shared';

import { UniversitySearchScreen } from './UniversitySearchScreen';

type ArtistUniversityFieldProps = {
  onValueChange: (universities: UniversitySummary[]) => void;
  value: UniversitySummary[];
  /** 필드 위 라벨. 온보딩처럼 제목이 따로 있으면 기본값을 그대로 쓴다. */
  label?: string;
};

/**
 * 작가 촬영 가능 학교 선택(여러 개, 최대 ARTIST_UNIVERSITY_MAX).
 * 검색 칸을 누르면 학교 검색 화면이 전체 화면으로 덮이고, 고르면 칩으로 쌓인다.
 */
export function ArtistUniversityField({
  label = '학교명 검색',
  onValueChange,
  value,
}: ArtistUniversityFieldProps) {
  const [isSearching, setIsSearching] = useState(false);
  const isFull = value.length >= ARTIST_UNIVERSITY_MAX;

  const select = (university: UniversitySummary) => {
    setIsSearching(false);
    if (value.some((item) => item.universityId === university.universityId)) return;
    if (isFull) return;
    const { universityId, name, campusType } = university;
    onValueChange([...value, { universityId, name, campusType }]);
  };

  if (isSearching) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-100">
        <UniversitySearchScreen
          initialKeyword=""
          onBack={() => setIsSearching(false)}
          onSelect={select}
        />
      </div>
    );
  }

  const searchButton = (
    <button
      aria-label="학교명 검색 화면 열기"
      className="flex h-14 w-full items-center gap-2 rounded-md border border-transparent bg-neutral-0 px-4 text-left transition-colors hover:border-primary-400 disabled:opacity-40 disabled:hover:border-transparent"
      disabled={isFull}
      onClick={() => setIsSearching(true)}
      type="button"
    >
      <span className="flex-1 text-body-6 text-neutral-500">
        {isFull ? `최대 ${ARTIST_UNIVERSITY_MAX}개까지 등록할 수 있어요` : '학교명을 검색하세요'}
      </span>
      <Search aria-hidden className="text-neutral-500" size={20} strokeWidth={1.8} />
    </button>
  );

  const chips = value.length ? (
    <ul aria-label="선택한 학교" className="mt-3 flex flex-wrap gap-2">
      {value.map((university) => {
        const name = universityDisplayName(university);
        return (
          <li key={university.universityId}>
            <span className="flex h-9 items-center gap-1 rounded-full border border-primary bg-neutral-0 pl-3 pr-1.5 text-body-5 text-neutral-950">
              {name}
              <button
                aria-label={`${name} 삭제`}
                className="flex size-6 items-center justify-center text-neutral-500"
                onClick={() =>
                  onValueChange(value.filter((item) => item.universityId !== university.universityId))
                }
                type="button"
              >
                <X aria-hidden size={16} strokeWidth={1.8} />
              </button>
            </span>
          </li>
        );
      })}
    </ul>
  ) : null;

  return (
    <div>
      <div className="mb-2 flex items-center gap-1.5">
        <span className="text-body-4 text-neutral-800">{label}</span>
        <span className="text-caption-2 text-neutral-500">
          {value.length}/{ARTIST_UNIVERSITY_MAX}
        </span>
      </div>
      {searchButton}
      {chips}
    </div>
  );
}
