# Firebase 설정 가이드

이 프로젝트는 Firebase Authentication을 사용하여 사용자 인증을 처리합니다.

## 1. Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/)에 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름 입력 (예: `dan-mvp-gallery`)
4. Google Analytics 설정 (선택사항)
5. 프로젝트 생성 완료

## 2. 웹 앱 등록

1. Firebase 프로젝트 대시보드에서 **웹 아이콘(</>)** 클릭
2. 앱 닉네임 입력 (예: `3만원MVP`)
3. Firebase Hosting 설정은 **체크하지 않음**
4. "앱 등록" 클릭
5. **Firebase SDK 설정 정보 복사** (다음 단계에서 사용)

## 3. Authentication 활성화

1. 좌측 메뉴에서 **Authentication** 선택
2. "시작하기" 클릭
3. **Sign-in method** 탭 선택
4. 다음 제공업체 활성화:

### 이메일/비밀번호 활성화
- "이메일/비밀번호" 클릭
- "사용 설정" 토글 ON
- "저장" 클릭

### Google 로그인 활성화
- "Google" 클릭
- "사용 설정" 토글 ON
- 프로젝트 공개용 이름 입력
- 프로젝트 지원 이메일 선택
- "저장" 클릭

## 4. 환경 변수 설정

Firebase SDK 설정 정보를 `.env.local` 파일에 입력하세요.

### Firebase 설정 찾기
1. 프로젝트 설정 (⚙️ 아이콘) 클릭
2. "일반" 탭의 "내 앱" 섹션으로 스크롤
3. "Firebase SDK snippet" → "구성" 선택
4. 아래 값들을 복사

### .env.local 파일 수정

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

**주의**: `.env.local` 파일은 `.gitignore`에 포함되어 있어 Git에 커밋되지 않습니다.

## 5. 승인된 도메인 추가 (배포 시)

프로덕션 배포 시 도메인을 승인된 도메인에 추가해야 합니다.

1. Firebase Console → Authentication → Settings
2. "Authorized domains" 탭
3. "도메인 추가" 클릭
4. 배포 도메인 입력 (예: `your-app.vercel.app`)
5. "추가" 클릭

## 6. 개발 서버 재시작

환경 변수 변경 후 개발 서버를 재시작하세요:

```bash
npm run dev
```

## 기능 확인

- ✅ 회원가입: `/signup`
- ✅ 로그인: `/login`
- ✅ Google OAuth 로그인
- ✅ 이메일/비밀번호 로그인
- ✅ 로그아웃
- ✅ 인증 상태 유지

## 문제 해결

### "Firebase: Error (auth/configuration-not-found)"
- `.env.local` 파일이 제대로 설정되었는지 확인
- 개발 서버를 재시작했는지 확인

### "Firebase: Error (auth/unauthorized-domain)"
- Firebase Console에서 localhost:3004가 승인된 도메인에 있는지 확인
- Authentication → Settings → Authorized domains에서 확인

### Google 로그인이 작동하지 않음
- Firebase Console에서 Google 로그인이 활성화되었는지 확인
- 프로젝트 지원 이메일이 설정되었는지 확인

## 보안 규칙 (선택사항)

Firestore나 Storage를 사용하는 경우 보안 규칙을 설정하세요.

```javascript
// Firestore 보안 규칙 예시
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /mvps/{mvpId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 참고 자료

- [Firebase 문서](https://firebase.google.com/docs)
- [Firebase Authentication 가이드](https://firebase.google.com/docs/auth)
- [Next.js + Firebase 통합](https://firebase.google.com/docs/web/setup)
