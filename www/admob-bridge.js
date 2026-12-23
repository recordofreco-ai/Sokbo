/**
 * AdMob 연동 브리지 (Capacitor 네이티브 환경 전용)
 * 웹 브라우저나 피클 미니앱에서는 자동으로 무시(no-op)됩니다.
 * 출시 전 아래 ID 3개를 실제 Google AdMob 콘솔에서 발급한 ID로 교체하세요.
 */
window.BreakingAdMob = (() => {
  const USE_TEST_ADS = true; // 비공개 테스트 완료 후 정식 출시 직전에 false 로 변경 (개발 중 실제 광고 클릭 시 계정 정지 주의)
  const APP_ID = 'ca-app-pub-4521913384914686~4092168417'; // 속보! 생존데스크 (Android)
  const INTERSTITIAL_ID = 'ca-app-pub-4521913384914686/5213678397'; // breaking_interstitial_gameover
  const REWARDED_ID = 'ca-app-pub-4521913384914686/3791263002';     // breaking_rewarded_revive

  let runCount = 0;

  function getPlugin() {
    return window.Capacitor && window.Capacitor.Plugins ? window.Capacitor.Plugins.AdMob : null;
  }

  async function init() {
    const AdMob = getPlugin();
    if (!AdMob) return;
    try {
      await AdMob.initialize({
        requestTrackingAuthorization: false,
        initializeForTesting: USE_TEST_ADS
      });
    } catch (e) {
      console.warn('AdMob init skipped:', e);
    }
  }

  async function maybeShowInterstitial() {
    runCount += 1;
    // 초반 이탈 방지: 게임오버 2판마다 1회만 전면 광고 표시
    if (runCount % 2 !== 0) return false;
    const AdMob = getPlugin();
    if (!AdMob) return false;
    try {
      await AdMob.prepareInterstitial({ adId: INTERSTITIAL_ID, isTesting: USE_TEST_ADS });
      await AdMob.showInterstitial();
      return true;
    } catch (e) {
      console.warn('Interstitial skipped:', e);
      return false;
    }
  }

  async function showReviveRewarded() {
    const AdMob = getPlugin();
    if (!AdMob) return false;
    try {
      await AdMob.prepareRewardVideoAd({ adId: REWARDED_ID, isTesting: USE_TEST_ADS });
      const res = await AdMob.showRewardVideoAd();
      return Boolean(res && res.type);
    } catch (e) {
      console.warn('Rewarded ad skipped:', e);
      return false;
    }
  }

  return { APP_ID, INTERSTITIAL_ID, REWARDED_ID, init, maybeShowInterstitial, showReviveRewarded };
})();
