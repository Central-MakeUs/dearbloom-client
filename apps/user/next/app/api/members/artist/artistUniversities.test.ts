import assert from 'node:assert/strict';
import test from 'node:test';

import { parseArtistUniversityIds } from './artistUniversities.ts';

test('학교를 안 고르면 빈 목록', () => {
  assert.deepEqual(parseArtistUniversityIds([], 5), []);
});

test('숫자 문자열을 ID 로 바꾸고 중복은 합친다', () => {
  assert.deepEqual(parseArtistUniversityIds(['12', ' 34 ', '12'], 5), [12, 34]);
});

test('최대 개수를 넘으면 잘못된 요청', () => {
  assert.equal(parseArtistUniversityIds(['1', '2', '3', '4', '5', '6'], 5), undefined);
});

test('중복을 합친 뒤 개수를 센다', () => {
  assert.deepEqual(parseArtistUniversityIds(['1', '2', '3', '4', '5', '5'], 5), [1, 2, 3, 4, 5]);
});

test('숫자가 아니거나 0 이하면 잘못된 요청', () => {
  assert.equal(parseArtistUniversityIds(['abc'], 5), undefined);
  assert.equal(parseArtistUniversityIds(['0'], 5), undefined);
  assert.equal(parseArtistUniversityIds(['1.5'], 5), undefined);
  assert.equal(parseArtistUniversityIds([''], 5), undefined);
});

test('파일 같은 문자열이 아닌 값은 잘못된 요청', () => {
  assert.equal(parseArtistUniversityIds([{}], 5), undefined);
});
