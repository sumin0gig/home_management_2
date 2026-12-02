# CLAUDE.md

이 저장소에서 작업할 때 따르는 규칙.

## 프로젝트

- 집안일 관리 React Native 앱 (RN 0.80.3, React 19.1). 백엔드는 AWS Amplify Gen 2 (`amplify/`).
- 이 저장소는 기존 저장소 [`sumin0gig/home_management`](https://github.com/sumin0gig/home_management)의 코드를 수민이 직접 다시 입력하며 만드는 새 저장소다.
  - **작업은 이 저장소에서만 한다.** 기존 저장소는 원본 코드를 보는 참고용이며 수정하지 않는다.
  - 원본을 옮길 때도 아래 "마스코트 제거"와 "컴포넌트 규칙"이 원본보다 우선한다.
- 폴더 구조 (원본과 같음)
  - `src/screens` 화면, `src/components` 공용·흐름별 컴포넌트, `src/navigation` 네비게이션
  - `src/store` Zustand 스토어, `src/widget` 홈 화면 위젯, `src/utils` 유틸, `src/styles` 색·공용 스타일
  - `actions/index.ts` (프로젝트 루트) 서버·인증·외부 링크 호출 함수 전부

## 컴포넌트 규칙: import한 컴포넌트만 쓴다

JSX에는 **React Native 등 라이브러리에서 import한 컴포넌트, 또는 프로젝트에서 직접 만든 컴포넌트만** 쓴다.
`<div>`, `<span>`, `<text>`, `<p>`, `<button>`, `<img>`, `<svg>`처럼 HTML식 소문자 태그는 쓰지 않는다.

```tsx
// 맞음
import { Pressable, Text, View } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';

<View>
  <Text>오늘 할 일</Text>
</View>

// 틀림
<div>
  <text>오늘 할 일</text>
</div>
```

| 하려는 것 | 쓰는 것 |
|---|---|
| 감싸는 상자 | `View` (`react-native`) |
| 글자 | `Text` (`react-native`) |
| 누르는 것 | `Pressable` (`react-native`) |
| 이미지 | `Image` (`react-native`) |
| 스크롤 / 목록 | `ScrollView`, `FlatList` (`react-native`) |
| 입력칸 | `TextInput` (`react-native`) |
| 벡터 그림 | `Svg`, `G`, `Path`, `Rect`, `Circle` (`react-native-svg`) |
| 애니메이션 | `Animated.View` 등 (`react-native-reanimated`) |

## 마스코트 제거

이 저장소에는 **마스코트 기능을 넣지 않는다.** 원본에서 아래 파일은 옮기지 않는다.

- `src/components/Mascot/` 전체
- `src/components/MascotSetup/`
- `src/store/useMascotStore.ts`, `src/utils/happiness.ts` (마스코트 행복도)
- `src/components/Celebration/HappinessGauge.tsx` (마스코트 행복도 게이지)
- 마스코트 페이지: `src/screens/home/MascotCollectionScreen.tsx`, `src/screens/home/MascotDetailScreen.tsx`
- 위 파일들의 테스트 (`__tests__/components/Mascot/`, `__tests__/components/MascotSetup/`, `__tests__/screens/home/MascotCollectionScreen.test.tsx`, `__tests__/screens/home/MascotDetailScreen.test.tsx`, `__tests__/utils/happiness.test.ts`, `__tests__/utils/actionCatalog.test.ts`)

원본에서 마스코트를 쓰던 다른 파일은 **마스코트 부분만 빼고** 옮긴다.

- 네비게이션 (`RootNavigator`, `MainNavigator`, `types.ts`): 마스코트 화면 경로와 온보딩의 마스코트 만들기 단계를 뺀다.
- 온보딩 (`WelcomeScreen`, `useWelcomeGate`, `RoomWaitingScreen`): 마스코트 그림·단계를 뺀다.
- 평면도 (`FloorPlan/*`): 방 안을 돌아다니는 마스코트를 뺀다.
- 홈·방·집안일 화면, 설정·회원 탈퇴 화면: 마스코트 표시, 마스코트 메뉴, 마스코트 삭제 처리를 뺀다.
- 스토어 (`useTaskStore`, `useAuthStore`): 완료 시 행복도 갱신, 마스코트 불러오기를 뺀다.
- 위젯 (`src/widget/*`, `WidgetPreview`): 스냅샷과 위젯 화면에서 마스코트를 뺀다.
- `actions/index.ts`: 마스코트 API 함수와 회원 탈퇴 시 마스코트 삭제를 뺀다.
- `amplify/data/resource.ts`의 마스코트 모델: 백엔드 스키마라서 지울지는 수민에게 먼저 묻는다.

### 완료 축하

집안일을 완료하면 **축하 문구**를 보여 준다. 마스코트는 넣지 않는다.

- 문구는 원본 `src/utils/praise.ts`처럼 여러 개 중에서 골라 매번 다르게 보여 준다.
- 그날의 마지막 할 일을 완료하면 원본처럼 **불꽃놀이**(`src/components/Celebration/Fireworks.tsx`)와 함께 보여 준다. 원본의 마스코트 상반신 자리에는 축하 문구를 둔다.
- 완료 되돌리기, 연속 기록(스트릭), 푸시 알림은 넣지 않는다.

## 화면 문구

- **"밀린 일"이라는 표현을 쓰지 않는다.** 기한이 지난 일도 "할 일"이다. 개별 행의 상태 라벨("4일 지남")은 쓴다.

## 명령어

- `npm test` Jest 테스트 (`__tests__/`)
- `npm run lint` ESLint
- `npx tsc --noEmit` 타입 검사
- `npx prettier --write <파일>` 포맷

## API 함수: `actions/index.ts`

- 서버(Amplify `client`), 인증(`aws-amplify/auth`), 외부 링크를 부르는 함수는 전부 루트의 `actions/index.ts` 한 파일에 둔다. 섹션 주석으로 묶는다 (공통 / 인증 / 사용자 / 외부 링크 / 앱 업데이트 / 방 / 집안일 / 회원 탈퇴).
- `actions/index.ts`는 `src/store/*`를 import하지 않는다. 스토어가 actions를 import한다.
- 두 스토어가 같이 쓰는 여러 단계 함수(`deleteTaskWithChildren`, `deleteRoomWithChildren`, `rollbackOnFailure`)도 여기에 둔다.
- API를 부르고 상태도 바꾸는 함수(`addRoom`, `createTask` 등)는 스토어에 남긴다.

## 비동기 처리

### Promise 체인 우선

호출 하나의 성공·실패·완료에만 반응하면 `async` + `try/catch` 대신 `.then` / `.catch` / `.finally`를 쓴다.

```tsx
const onJoin = () => {
  setIsJoining( true );
  return joinFamily( inviteCode.trim() )
  .then( ok => ok && navigation.popToTop() )
  .finally( () => setIsJoining( false ) );
};
```

여러 호출을 순서대로 기다리거나, 기다린 결과를 뒤에서 쓰면 `async`/`await`가 낫다 (예: `addRoom`).

### 실패는 한 곳에서만 처리한다

1. **API 함수** (`actions/index.ts`): 실패하면 throw한다. 화면에서 직접 부르면 체인 끝에 실제로 뭔가 하는 `.catch`를 둔다 (`setError( ... )`).
2. **스토어 액션**: 자기 실패를 잡아서 스토어의 `error`에 적고 **`false`로 끝낸다. reject하지 않는다.** 성공은 `true`.
3. **화면·컴포넌트**: 스토어 액션에 `.catch`를 달지 않고 결과로 나눈다.
   - 할 일이 없으면 그냥 return: `const onRoomMove = (...) => updateRoomPosition( roomId, x, y );`
   - 성공일 때만: `.then( ok => ok && navigation.popToTop() )`
   - 실패도 처리: `.then( ok => ok ? goBack() : setError( useTaskStore.getState().error ) )`

- 아무것도 안 하는 `.then( () => {} )`, 빈 `.catch`를 두지 않는다. 삼키는 것이 의도인 내부 처리는 이유를 주석으로 적는다.
- 체인을 return해서 호출한 쪽이나 테스트가 기다릴 수 있게 한다.

### 서로 상관없는 호출은 `Promise.all`

결과가 서로 필요 없는 호출은 한꺼번에 시작하고 `Promise.all`로 기다린다. 앞 결과가 필요한 호출(`Family.create` → `FamilyMember.create`)은 순서대로 `await`한다.

## 코드 모양

> 지금 `.prettierrc.js`, `.eslintrc.js`는 RN 기본값이다. 아래 따옴표 규칙은 원본 설정을 옮기기 전까지 손으로 맞춘다.

### 따옴표

- `src/components/**`, `src/screens/**`, `__tests__/**`: **큰따옴표**
- 그 밖(`src/store`, `actions`, `src/navigation`, `src/widget`, `amplify` 등): **작은따옴표**

### 여러 줄 JSX 닫는 괄호

속성이 여러 줄이면 `>`는 따로 한 줄에, 여는 `<Tag`와 같은 들여쓰기로 둔다.

```tsx
<Pressable
  style={ styles.chip }
  onPress={ onPress }
>
  <Text> 추가 </Text>
</Pressable>
```

### 괄호·중괄호 안쪽 공백 (`src/components/**`, `src/screens/**`, `__tests__/**`만)

Prettier가 지워 버리므로 포맷한 뒤 손으로 다시 넣는다.

- 인자가 있는 함수 **호출**은 한 줄일 때 `(` 뒤와 `)` 앞에 공백: `useFamilyStore( state => state.family )`
  - 빈 호출 `fn()`, 함수 매개변수 `(a, b) => {}`, 묶음 괄호, `if (` `for (` `catch (`에는 넣지 않는다.
  - 여러 줄 호출에서 괄호에 붙은 내용이 있으면 넣는다: `StyleSheet.create( {` … `} );`
- JSX 중괄호도 한 줄일 때 안쪽 공백: `style={ styles.content }`, `{ children }`
- 태그 안 내용이 한 줄짜리 하나면 태그와 내용 사이에도 공백: `<Text style={ styles.error }> { error } </Text>`

### 긴 JSX 삼항 (50자 이상)

```tsx
{
  condition
  ? <TrueBranch />
  : <FalseBranch />
}
```

`null`이면 `: null`. 문자열·값을 고르는 삼항(`{isSaving ? '저장 중' : '저장'}`)은 그대로 둔다.

### 여러 줄 Promise 체인 (모든 폴더)

`.then` / `.catch` / `.finally`는 체인이 시작한 줄과 **같은 들여쓰기**에 둔다.

```ts
getCurrentAuthUser()
.then(() => set({ status: 'signedIn' }))
.catch(() => set({ status: 'signedOut' }));
```

## 색

`src/styles/commonStyle.ts`

- `colors`: 일반 팔레트 (방 색, 흰색·검정·회색)
- `commonColor`: 역할별 색 (화면 배경, 주 버튼 `touchable`, 위험 `negative`, 모달 배경 `overlay`). 역할이 있는 곳에는 `commonColor`를 쓴다.

## AWS (Amplify)

- **원본 `home_management`와 같은 백엔드를 쓴다.** 원본 폴더의 `amplify_outputs.json`을 이 저장소 루트로 복사해서 쓴다 (`.gitignore`에 있어 커밋되지 않는다).
- `amplify/` 코드는 원본과 같게 입력한다. 앱 코드가 `amplify/data/resource.ts`의 `Schema` 타입을 쓰기 때문이다.
- **이 저장소에서는 `npx ampx sandbox`나 배포를 하지 않는다.** 백엔드를 바꿀 일이 생기면 원본 저장소에서 하거나 수민에게 먼저 묻는다.
- 구글 로그인은 Cognito 호스팅 UI로 하고, 리디렉션 주소는 `homemanagement://callback/`이다. `AndroidManifest.xml`의 `homemanagement` 스킴과 맞아야 한다.
- 이미 설치된 AWS 관련 패키지: `aws-amplify`, `@aws-amplify/react-native`, `@aws-amplify/rtn-web-browser`, `@react-native-async-storage/async-storage`, `@react-native-community/netinfo`, `react-native-get-random-values` / 백엔드용 devDependencies `@aws-amplify/backend`, `@aws-amplify/backend-cli`, `aws-cdk-lib`, `constructs`, `esbuild`, `@types/aws-lambda`.
- Metro는 `amplify/`와 AWS SDK·CDK 패키지를 읽지 않도록 막아 두었다 (`metro.config.js`). 앱 코드에서 `amplify/` 안의 값을 import하면 안 된다 (`import type`만 쓴다).

## Play Store

- **기존 Play Store 앱을 업데이트한다.** 패키지 이름은 `com.homemanagement`이며 바꾸지 않는다.
- 버전은 `android/app/build.gradle`의 `versionCode`, `versionName`. 올릴 때마다 `versionCode`를 1씩 올린다 (원본 마지막이 8, 이 저장소는 9부터).
- 릴리스 서명은 원본과 같은 업로드 키를 쓴다. 키 정보는 저장소 밖 `~/.gradle/gradle.properties`의 `HOMEMANAGEMENT_UPLOAD_STORE_FILE`, `HOMEMANAGEMENT_UPLOAD_STORE_PASSWORD`, `HOMEMANAGEMENT_UPLOAD_KEY_ALIAS`, `HOMEMANAGEMENT_UPLOAD_KEY_PASSWORD`에 있다. 키 파일과 비밀번호는 절대 커밋하지 않는다.
- 업로드할 파일: `cd android && ./gradlew bundleRelease` → `android/app/build/outputs/bundle/release/app-release.aab`
- `targetSdkVersion`은 36. 릴리스 빌드는 ProGuard(`minifyEnabled`)가 켜져 있다.

## 하지 않는 것

- 새 라이브러리는 수민에게 묻지 않고 추가하지 않는다.
- 백엔드 배포(`npx ampx sandbox`, 배포)를 하지 않는다. 스키마나 함수가 바뀌면 "배포 필요"로 알린다.
- `amplify_outputs.json`, `google-services.json`, 키 파일을 커밋하지 않는다.
