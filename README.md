# masker

**이름·학교·회사명을 AI에 노출하지 않고 이력서 피드백을 받는다.**

이력서를 AI에게 보내면 개인정보가 고스란히 넘어간다. masker는 이미지 위에서 민감 영역을 직접 마스킹한 뒤 OCR → AI 평가 파이프라인을 구성해, 처음부터 개인정보가 AI에 전달되지 않는 구조로 설계한 서비스다.

---

## 4단계 플로우

```
upload → mask → edit → result
```

**1. upload** — PDF 업로드 → Python 마이크로서비스(FastAPI)로 단일 롱이미지 변환

**2. mask** — SvelteKit Canvas 위에서 드래그로 마스크 영역을 직접 그린 뒤, html2canvas로 캡처. 마스킹된 이미지가 다음 단계로 넘어가고, 원본은 더 이상 사용되지 않는다.

**3. edit** — Google Vision API(`DOCUMENT_TEXT_DETECTION`)로 OCR 처리. 추출된 텍스트를 사용자가 직접 교정한 뒤 AI 평가를 요청한다.

**4. result** — 이력서 텍스트 + 공고 선호사항을 OpenAI GPT-4o에 전달. 마크다운 형식 피드백 출력.

---

## 핵심 설계 결정

**마스킹은 왜 브라우저에서 하는가**
서버에서 마스킹하면 원본 이미지가 서버를 거친다. 브라우저에서 마스킹하면 원본은 사용자 기기 밖으로 나가지 않는다. 마스킹된 결과물만 서버로 전송되므로, 개인정보가 서버와 AI 어디에도 전달되지 않는 구조가 된다.

**PDF 변환을 마이크로서비스로 분리**
Python 생태계(pdf2image)가 Node.js보다 PDF 처리에 적합하다. FastAPI 마이크로서비스로 분리해 역할을 명확히 나눴다.

**OCR → 사용자 교정 → AI 평가**
OCR 결과를 바로 AI에 넘기지 않는다. 사용자가 오탈자를 교정한 뒤 AI에게 전달해 평가 품질을 높인다.

---

## 기술 스택

| 영역 | 기술 |
|------|------|
| Frontend | SvelteKit, TypeScript, html2canvas |
| Backend | Node.js, Express, TypeScript |
| PDF 처리 | Python, FastAPI, pdf2image |
| OCR | Google Vision API (DOCUMENT_TEXT_DETECTION) |
| AI 평가 | OpenAI GPT-4o |
| 인증 | JWT, HttpOnly 쿠키 (XSS·CSRF 방어) |
| Infra | Docker, docker-compose, nginx |

---

## 프로젝트 구조

```
masker/
├── client/
│   ├── server/       # Express API (OCR, OpenAI 연동)
│   ├── web/          # SvelteKit (4단계 UI)
│   └── types/        # 공유 타입 패키지
├── pdf2img/          # FastAPI (PDF → 이미지 변환)
├── nginx/            # 리버스 프록시
└── docker-compose.yml
```

---

## 로컬 실행

```bash
# 환경 변수 설정
cp client/server/.env.example client/server/.env
# GOOGLE_VISION_API_KEY, OPENAI_API_KEY 입력

# 전체 스택 실행
docker-compose up
```
