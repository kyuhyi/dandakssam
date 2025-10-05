# 단 하루! 딱 하나의 기능으로! 삼 만원! 버는 프로젝트

Next.js 14 기반의 바이브코딩 MVP 갤러리 웹앱입니다.

## 🚀 프로젝트 개요

하루 만에 만든 단일 기능 MVP를 공유하고, 서로의 아이디어를 벤치마킹하는 커뮤니티 플랫폼입니다.

### 핵심 컨셉
- **단 하루**: 24시간 이내 제작
- **딱 하나의 기능**: 단일 기능에 집중
- **삼 만원**: 하루 3만원 수익 목표

## 🛠️ 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Theme**: 다크모드 + 글래스모피즘
- **Authentication**: Firebase Authentication
- **Database**: Firebase (준비됨)

## 📂 프로젝트 구조

```
dan/
├── app/
│   ├── page.tsx              # 홈페이지 (히어로 + 탑 제출물)
│   ├── login/                # 로그인 페이지
│   ├── signup/               # 회원가입 페이지
│   ├── gallery/              # 갤러리 페이지
│   ├── submit/               # MVP 제출 페이지
│   ├── mvp/[id]/            # MVP 상세 페이지
│   ├── about/                # 프로젝트 소개
│   ├── admin/                # 관리자 페이지
│   └── api/                  # API 라우트
│       ├── mvp/             # MVP CRUD
│       └── admin/mvp/       # 관리자 승인/반려
├── components/
│   ├── Navigation.tsx        # 글래스모피즘 네비게이션 (인증 상태 반영)
│   ├── Hero.tsx             # 패럴랙스 히어로
│   └── MvpCard.tsx          # MVP 카드 컴포넌트
├── lib/
│   ├── firebase.ts          # Firebase 설정
│   └── auth-context.tsx     # 인증 Context Provider
├── types/
│   └── index.ts             # TypeScript 타입 정의
└── public/
    └── images/logo/         # 로고 이미지
```

## 🎨 주요 기능

### 사용자 기능
- ✅ 패럴랙스 히어로 섹션
- ✅ MVP 갤러리 (필터/검색/정렬)
- ✅ MVP 제출 폼 (URL 또는 이미지)
- ✅ MVP 상세 페이지
- ✅ 좋아요/공유 기능
- ✅ Firebase 인증 (이메일/비밀번호)
- ✅ Google OAuth 로그인
- ✅ 회원가입/로그인/로그아웃

### 관리자 기능
- ✅ 제출물 검수 대시보드
- ✅ 승인/반려 관리
- ✅ 필터링 및 검색

## 🚀 시작하기

### 1. 의존성 설치
```bash
npm install
```

### 2. Firebase 설정
**필수**: Firebase 인증을 사용하려면 Firebase 프로젝트 설정이 필요합니다.

1. [Firebase Console](https://console.firebase.google.com/)에서 프로젝트 생성
2. Authentication 활성화 (이메일/비밀번호, Google)
3. `.env.local` 파일에 Firebase 설정 추가

상세한 설정 방법은 [FIREBASE_SETUP.md](FIREBASE_SETUP.md)를 참고하세요.

### 3. 개발 서버 실행
```bash
npm run dev
```

서버 주소: [http://localhost:3004](http://localhost:3004)

### 4. 프로덕션 빌드
```bash
npm run build
npm start
```

## 📋 페이지 구조

- `/` - 홈페이지 (히어로 + 탑 제출물)
- `/about` - 프로젝트 소개
- `/gallery` - MVP 갤러리
- `/submit` - MVP 제출
- `/mvp/[id]` - MVP 상세 페이지
- `/login` - 로그인
- `/signup` - 회원가입
- `/admin` - 관리자 대시보드

## 🎯 API 엔드포인트

### MVP API
- `GET /api/mvp` - MVP 목록 조회
- `POST /api/mvp` - MVP 제출
- `GET /api/mvp/:id` - MVP 상세 조회
- `PATCH /api/mvp/:id/like` - 좋아요

### 관리자 API
- `POST /api/admin/mvp/:id/approve` - MVP 승인
- `POST /api/admin/mvp/:id/reject` - MVP 반려

## 🎨 디자인 토큰

### 컬러
- Background: `#0B0F14`
- Card: `#0E131A`
- Glass: `rgba(255, 255, 255, 0.08)`
- Neon Blue: `#4FC3F7`
- Neon Purple: `#9C7BFF`
- Neon Green: `#6EE7B7`

### 스타일
- 라운드: `16px`
- 글래스모피즘: `backdrop-filter: blur(10px)`
- 트랜지션: `150-250ms`

## 📝 데이터 모델

### MVP
```typescript
{
  id: string;
  title: string;
  tagline: string;
  core_feature: string;
  revenue_hypothesis: string;
  url?: string;
  image_url?: string;
  category: string;
  stack: string[];
  build_hours: number;
  likes: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
  submitterEmail?: string;
}
```

## 🔄 개발 로드맵

### V1 (현재)
- ✅ 홈/갤러리/제출/상세 페이지
- ✅ 관리자 간이 승인
- ✅ URL 또는 이미지 업로드
- ✅ 기본 검색/정렬
- ✅ 좋아요 (로컬)
- ✅ Firebase Authentication
- ✅ 이메일/비밀번호 로그인
- ✅ Google OAuth 로그인

### V1.1 (예정)
- Firebase Firestore 연동
- 실시간 데이터베이스
- 사용자 프로필
- 썸네일 자동 생성

### V2 (향후)
- 댓글 시스템
- 북마크 동기화
- 랭킹/뱃지
- 알림 기능

## 📄 라이선스

MIT
