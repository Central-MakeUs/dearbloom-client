import assert from 'node:assert/strict';
import test from 'node:test';

import { findSchoolBySlug, schoolSlugs } from './schoolSlug.ts';

const hongik = { universityId: 171, name: '홍익대학교', campusType: '본교' };
const hongikSejong = { universityId: 397, name: '홍익대학교', campusType: '제2캠퍼스' };

test('본교는 학교명만, 다른 캠퍼스는 학교명-캠퍼스', () => {
  const slugs = schoolSlugs([hongik, hongikSejong]);
  assert.equal(slugs.get(171), '홍익대학교');
  assert.equal(slugs.get(397), '홍익대학교-제2캠퍼스');
});

test('캠퍼스 표기의 공백은 - 로 바꾼다', () => {
  const slugs = schoolSlugs([{ universityId: 5, name: '가나대학교', campusType: '서울 캠퍼스' }]);
  assert.equal(slugs.get(5), '가나대학교-서울-캠퍼스');
});

test('규칙상 겹치면 둘 다 -id 를 붙인다', () => {
  const a = { universityId: 1, name: '다라대학교', campusType: '본교' };
  const b = { universityId: 2, name: '다라대학교', campusType: '' };
  const slugs = schoolSlugs([a, b]);
  assert.equal(slugs.get(1), '다라대학교-1');
  assert.equal(slugs.get(2), '다라대학교-2');
});

test('인코딩된 주소로도 학교를 찾는다', () => {
  const list = [hongik, hongikSejong];
  assert.equal(findSchoolBySlug(list, encodeURIComponent('홍익대학교-제2캠퍼스')), hongikSejong);
  assert.equal(findSchoolBySlug(list, '홍익대학교'), hongik);
});

test('NFD 로 들어온 한글 주소도 찾는다', () => {
  assert.equal(findSchoolBySlug([hongik], '홍익대학교'.normalize('NFD')), hongik);
});

test('없는 학교나 깨진 인코딩이면 undefined', () => {
  assert.equal(findSchoolBySlug([hongik], '없는대학교'), undefined);
  assert.equal(findSchoolBySlug([hongik], '%E0%A4%A'), undefined);
});
