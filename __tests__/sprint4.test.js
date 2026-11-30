import React from 'react';
import { act, create } from 'react-test-renderer';
import MaintenanceWarningScreen from '../src/screens/MaintenanceWarningScreen';

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => ({ popToTop: jest.fn(), navigate: jest.fn() }),
}));

function textOf(tree) {
  return tree.root.findAllByType('Text').map((node) => node.props.children).flat().join(' ').replace(/\s+/g, ' ').trim();
}

function navigation() {
  return { navigate: jest.fn(), goBack: jest.fn() };
}

test('maintenance warning compares current hours with threshold and records follow-up status', async () => {
  let tree;
  act(() => { tree = create(<MaintenanceWarningScreen navigation={navigation()} />); });
  expect(textOf(tree)).toContain('PREVENTATIVE MAINTENANCE DUE');
  expect(textOf(tree)).toContain('SF-Q-004');
  expect(textOf(tree)).toContain('120.4 HRS');
  expect(textOf(tree)).toContain('120.0 HRS');
  expect(textOf(tree)).toContain('ACTION REQUIRED BY MAINTENANCE STAFF');

  await act(async () => tree.root.findByProps({ testID: 'maintenance-action' }).props.onPress());
  expect(textOf(tree)).toContain('SCHEDULED FOR SERVICE');
  expect(textOf(tree)).toContain('Maintenance service scheduled');
});
