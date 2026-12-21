/**
 * 학교별 페이지 주소(/school/{slug}). 검색 노출이 목적이라 학교명이 그대로 주소에 들어간다.
 *
 * - 본교: 학교명 그대로 → /school/홍익대학교
 * - 그 외 캠퍼스: 학교명-캠퍼스 → /school/홍익대학교-제2캠퍼스
 * - 위 규칙으로도 겹치면(같은 이름·같은 캠퍼스 표기) 뒤에 -{universityId} 를 붙여 구분한다.
 *
 * 순수 함수라 의존성 없이 node --test 로 검사한다.
 */
export interface SchoolLike {
  universityId: number;
  name: string;
  campusType: string;
}

function baseSlug(school: SchoolLike): string {
  const campus = school.campusType?.trim();
  const label = campus && campus !== '본교' ? `${school.name} ${campus}` : school.name;
  return label.trim().replace(/[\s/?#%]+/g, '-');
}

/** 학교 목록 전체를 보고 universityId → slug 를 만든다. 겹치는 slug 는 모두 -{id} 를 붙인다. */
export function schoolSlugs(schools: readonly SchoolLike[]): Map<number, string> {
  const counts = new Map<string, number>();
  for (const school of schools) {
    const base = baseSlug(school);
    counts.set(base, (counts.get(base) ?? 0) + 1);
  }

  const slugs = new Map<number, string>();
  for (const school of schools) {
    const base = baseSlug(school);
    slugs.set(school.universityId, (counts.get(base) ?? 0) > 1 ? `${base}-${school.universityId}` : base);
  }
  return slugs;
}

/** 주소의 slug(인코딩돼 있어도 됨)로 학교를 찾는다. 없으면 undefined. */
export function findSchoolBySlug<T extends SchoolLike>(schools: readonly T[], slug: string): T | undefined {
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    return undefined;
  }
  const slugs = schoolSlugs(schools);
  return schools.find((school) => slugs.get(school.universityId) === decoded.normalize('NFC'));
}
