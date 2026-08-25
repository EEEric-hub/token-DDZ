import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('iOS target is configured as a signed landscape iPhone app', async () => {
  const [info, project, scene] = await Promise.all([
    read('ios/App/App/Info.plist'),
    read('ios/App/App.xcodeproj/project.pbxproj'),
    read('ios/App/App/SceneDelegate.swift'),
  ]);

  assert.match(info, /NSLocalNetworkUsageDescription/);
  assert.match(info, /NSAllowsLocalNetworking/);
  assert.doesNotMatch(info, /UIInterfaceOrientationPortrait/);
  assert.match(project, /PRODUCT_BUNDLE_IDENTIFIER = com\.xueric\.tokenlandlords/);
  assert.match(project, /DEVELOPMENT_TEAM = 797AHAD79S/);
  assert.match(project, /TARGETED_DEVICE_FAMILY = 1/);
  assert.match(scene, /GameViewController\(\)/);
  assert.match(scene, /isIdleTimerDisabled = true/);
});

test('Capacitor iOS dependency and scripts stay available', async () => {
  const pkg = JSON.parse(await read('package.json'));
  assert.equal(pkg.dependencies['@capacitor/ios'], '8.5.0');
  assert.equal(pkg.scripts['ios:sync'], 'cap sync ios');
  assert.match(pkg.scripts['ios:build'], /xcodebuild/);
});
