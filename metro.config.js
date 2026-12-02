const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const SEP = '[/\\\\]';

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 프로젝트 안의 폴더 — 그 폴더 자체와 그 아래 전부
function projectDir(relativePath) {
  const parts = path
    .resolve(__dirname, relativePath)
    .split(/[/\\]/)
    .map(escapeRegExp);
  return new RegExp(`^${parts.join(SEP)}(${SEP}.*)?$`);
}

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * `amplify/`와 AWS SDK·CDK 패키지는 백엔드 빌드에만 쓰이고 앱 번들에는 들어가지 않는데,
 * 파일 수가 수만 개라 Metro가 매번 훑으면 번들링이 몇 분씩 걸리거나 메모리가 부족해진다.
 * Android 빌드 결과물(수 GB)도 같은 이유로 뺀다.
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    blockList: [
      projectDir('amplify'),
      projectDir('android/app/build'),
      projectDir('android/app/.cxx'),
      projectDir('android/build'),
      projectDir('android/.gradle'),
      /[/\\]node_modules[/\\]@aws-sdk[/\\].*/,
      /[/\\]node_modules[/\\]aws-cdk-lib[/\\].*/,
      /[/\\]node_modules[/\\]@aws-cdk[/\\].*/,
      /[/\\]node_modules[/\\]aws-cdk[/\\].*/,
      /[/\\]node_modules[/\\]@aws-amplify[/\\]backend.*/,
      // metro 기본값(exclusionList)에 있던 테스트 폴더 제외
      /[/\\]__tests__[/\\].*/,
    ],
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
