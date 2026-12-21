/**
 * 가입 폼의 universityId 값들을 백엔드로 보낼 ID 목록으로 바꾼다.
 * 학교는 선택이라 비어 있으면 [] 이고, 숫자가 아니거나 max 를 넘으면 undefined(잘못된 요청).
 * 같은 ID 는 하나로 합친다(백엔드도 합치지만 개수 검사를 정확히 하려고 먼저 합친다).
 */
export function parseArtistUniversityIds(values: unknown[], max: number): number[] | undefined {
  const ids = new Set<number>();

  for (const value of values) {
    if (typeof value !== 'string') return undefined;
    const id = Number(value.trim());
    if (!Number.isInteger(id) || id <= 0) return undefined;
    ids.add(id);
  }

  return ids.size > max ? undefined : [...ids];
}
