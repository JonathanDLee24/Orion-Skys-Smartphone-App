// The first react-test-renderer mount in a Jest worker initialises React
// Native's module tree, which costs the better part of a second on a cold
// worker. Whichever test happens to run first in that file pays for it, and
// under a loaded machine (parallel suites, CI) that first test can cross Jest's
// 5 s budget and fail with "Exceeded timeout" even though nothing is wrong.
//
// Mount and unmount a trivial tree once per file, in a hook, so the one-time
// cost is paid outside the tests and the timeout measures the test itself.
global.IS_REACT_ACT_ENVIRONMENT = true;

const React = require('react');
const { act, create } = require('react-test-renderer');
const { View } = require('react-native');

beforeAll(async () => {
  let tree;
  await act(async () => {
    tree = create(React.createElement(View));
  });
  await act(async () => tree.unmount());
});
