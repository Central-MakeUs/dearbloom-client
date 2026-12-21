import { apiGet, type RequestOptions } from './http';

export interface University {
  universityId: number;
  name: string;
  campusType: string;
  region: string;
  address: string;
}

/** 작가 정보에 실려 오는 학교 요약. 같은 학교명의 다른 캠퍼스는 campusType 으로 구분한다. */
export interface UniversitySummary {
  universityId: number;
  name: string;
  campusType: string;
}

/** 작가가 1명 이상 촬영 가능 학교로 등록한 학교 */
export interface UniversityWithArtists extends UniversitySummary {
  artistCount: number;
}

/** 대학교 검색 (prefix 자동완성) */
export function searchUniversities(keyword: string, limit = 10, opts?: RequestOptions): Promise<University[]> {
  const qs = new URLSearchParams({ keyword, limit: String(limit) });
  return apiGet<University[]>(`/api/universities/search?${qs.toString()}`, opts);
}

/** 작가가 있는 학교 목록(로그인 불필요). 학교별 페이지·sitemap 용. 학교명 → ID 순. */
export function getUniversitiesWithArtists(opts?: RequestOptions): Promise<UniversityWithArtists[]> {
  return apiGet<UniversityWithArtists[]>('/api/universities/with-artists', opts);
}

/** 화면 표시용 학교명. 본교는 학교명만, 그 외 캠퍼스는 "홍익대학교 제2캠퍼스" 처럼 붙인다. */
export function universityDisplayName(university: Pick<UniversitySummary, 'name' | 'campusType'>): string {
  const campus = university.campusType?.trim();
  return campus && campus !== '본교' ? `${university.name} ${campus}` : university.name;
}
