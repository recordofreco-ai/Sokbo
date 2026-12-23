# 속보! 생존데스크 — Android `.aab` 빌드 & 수익화 가이드

## 1. 사전 준비 (PC)
- Node.js 20 이상
- Android Studio (최신 버전, Android SDK 34/35 포함)

## 2. 안드로이드 프로젝트 생성 및 동기화
```bash
cd play-release/android-capacitor
npm install
npx cap add android
npx cap sync android
```

## 3. AdMob 실제 ID 연결 (발급 완료!)
1. Google AdMob 계정(`recordofreco@gmail.com`)에 **속보! 생존데스크** 및 광고 단위 2종이 이미 생성되어 있습니다.
2. `android/app/src/main/AndroidManifest.xml`에 **발급된 실제 AdMob 앱 ID** 메타데이터 추가:
   ```xml
   <meta-data
     android:name="com.google.android.gms.ads.APPLICATION_ID"
     android:value="ca-app-pub-4521913384914686~4092168417" />
   ```
3. `www/admob-bridge.js`에 실제 광고 단위 ID가 이미 입력되어 있습니다:
   - 전면 광고 (`breaking_interstitial_gameover`): `ca-app-pub-4521913384914686/5213678397`
   - 보상형 광고 (`breaking_rewarded_revive`): `ca-app-pub-4521913384914686/3791263002`
   - 테스트 기간에는 `USE_TEST_ADS = true` 유지, **정식 출시 빌드에서만 `false`로 변경**하세요.
4. `www/index.html` `</body>` 직전에 `<script src="admob-bridge.js"></script>` 추가하고 `finishGame()`에서 `window.BreakingAdMob.maybeShowInterstitial()` 호출.

## 4. 아이콘 & 서명된 `.aab` 생성
1. `play-release/icon_512x512.png`를 Android Studio **Image Asset** 도구로 앱 아이콘에 등록.
2. `Build > Generate Signed Bundle / APK > Android App Bundle (.aab)` 선택 후 **키스토어 생성**(비밀번호는 반드시 안전하게 보관).
3. 생성된 `.aab` 파일을 **Google Play Console**에 업로드!

## 5. 스토어 심사 통과 핵심 포인트
- 개인 계정은 출시 전 **비공개 테스트 테스터 12명 · 14일 유지** 필요.
- `play-release/privacy-policy.html`의 문의 이메일을 채워 공개 웹 URL(GitHub Pages 등)에 게시 후 Play Console에 입력.
- 대표 그래픽은 `play-release/feature_1024x500.png` 그대로 업로드.
