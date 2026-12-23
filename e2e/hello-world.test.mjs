import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {test} from 'node:test';
import {setTimeout as delay} from 'node:timers/promises';

function adb(...args) {
  return execFileSync('adb', args, {encoding: 'utf8', timeout: 15000});
}

async function waitForHeading() {
  const deadline = Date.now() + 45000;
  let lastError = 'No visible heading found';
  do {
    const xml = adb('exec-out', 'uiautomator', 'dump', '/dev/tty');
    // Match attributes on the same node, regardless of their order.
    const heading = xml.match(/<node\b[^>]*>/g)?.find(node =>
      node.includes('package="com.helloworld"') &&
      node.includes('resource-id="heading"'),
    );
    const bounds = heading?.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
    if (bounds && +bounds[3] > +bounds[1] && +bounds[4] > +bounds[2]) {
      return heading;
    }
    if (!xml.includes('<hierarchy')) {
      lastError = xml.trim() || 'Empty UI dump';
    }
    await delay(500);
  } while (Date.now() < deadline);
  assert.fail(`Timed out waiting for heading. ${lastError}. Check Metro and the emulator.`);
}

test('App launch displays exactly "Hello World" in the heading', async () => {
  adb('reverse', 'tcp:8082', 'tcp:8082');
  adb('shell', 'am', 'start', '-S', '-W', '-n', 'com.helloworld/.MainActivity');

  const heading = await waitForHeading();
  const text = heading.match(/\btext="([^"]*)"/)?.[1];
  assert.equal(text, 'Hello World');
});
