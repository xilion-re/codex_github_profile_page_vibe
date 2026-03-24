# GitHub Pages 개발자 포트폴리오

빌드 없이 바로 배포할 수 있는 정적 포트폴리오 사이트입니다.  
현재 구조는 GitHub Pages에서 그대로 동작하도록 `index.html`, `styles.css`, `script.js`만으로 구성되어 있습니다.

## 파일 구성

- `index.html`: 페이지 구조
- `styles.css`: 전체 레이아웃과 비주얼 스타일
- `script.js`: 포트폴리오 데이터와 섹션 렌더링 로직

## 가장 먼저 바꿀 곳

`script.js` 상단의 `portfolioData` 객체를 수정하면 됩니다.

- `profile`: 이름, 소개 문구, 코드 스니펫
- `heroLinks`: GitHub, 이메일, 이력서 링크
- `stats`: 숫자 강조 영역
- `projects`: 대표 프로젝트 카드
- `timeline`: 경력 요약
- `contact`: 마지막 CTA 영역

## 로컬에서 확인하기

정적 파일이라서 `index.html`을 직접 열어도 됩니다.  
로컬 서버로 보고 싶다면 아래처럼 실행해도 됩니다.

```powershell
python -m http.server 8080
```

그 다음 브라우저에서 `http://localhost:8080`으로 확인하세요.

## GitHub Pages 배포

1. GitHub에 저장소를 만듭니다.
2. 현재 파일들을 저장소 루트에 올립니다.
3. `main` 브랜치에 푸시합니다.
4. GitHub 저장소의 `Settings > Pages`로 이동합니다.
5. `Build and deployment`에서 `Deploy from a branch`를 선택합니다.
6. 브랜치는 `main`, 폴더는 `/ (root)`를 선택합니다.
7. 저장 후 잠시 기다리면 사이트 주소가 생성됩니다.

사용자/조직 페이지 저장소명이 `<username>.github.io`라면 루트 도메인에 배포되고,  
일반 저장소라면 `https://<username>.github.io/<repository>` 형태로 배포됩니다.

## 다음 확장 아이디어

- 프로젝트 썸네일 이미지 추가
- 다국어 지원
- 블로그 / 아티클 섹션 추가
- GitHub API 연동으로 최신 저장소 자동 표시
- 커스텀 도메인 연결
