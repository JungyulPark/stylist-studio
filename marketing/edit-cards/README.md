# 트렌드 에디트 소셜 카드

인스타그램·핀터레스트용 1080×1350 카드. 에디션마다 한국어(`-ko`)와 영어(`-en`) 한 장씩.

- 올리는 날: 각 에디션의 발행일(월요일) 또는 그 주 중
- 캡션: 에디션의 `dek` 문장 + 링크 `kstylist.cc/ko/edit/{slug}` (영어는 `/edit/{slug}`)
- 다시 만들기 (새 에디션 추가 후): Playwright가 있는 환경에서
  `node scripts/make-edit-cards.cjs <editions.json> public marketing/edit-cards [slug,slug]`
  (editions.json은 `functions/lib/edit-data.ts`의 `EDITIONS`를 JSON으로 내보낸 것)
