import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearDisabledIntegrations,
  disableIntegration,
  enableIntegration,
  isIntegrationDisabled,
} from '../../src/otel/disabledIntegrations';

describe('disabledIntegrations', () => {
  beforeEach(() => {
    clearDisabledIntegrations();
  });

  it('should mark an integration as disabled', () => {
    expect(isIntegrationDisabled('TestIntegration')).toBe(false);
    disableIntegration('TestIntegration');
    expect(isIntegrationDisabled('TestIntegration')).toBe(true);
  });

  it('should enable a disabled integration', () => {
    disableIntegration('TestIntegration');
    expect(isIntegrationDisabled('TestIntegration')).toBe(true);
    enableIntegration('TestIntegration');
    expect(isIntegrationDisabled('TestIntegration')).toBe(false);
  });

  it('should handle multiple integrations', () => {
    disableIntegration('Integration1');
    disableIntegration('Integration2');

    expect(isIntegrationDisabled('Integration1')).toBe(true);
    expect(isIntegrationDisabled('Integration2')).toBe(true);
    expect(isIntegrationDisabled('Integration3')).toBe(false);
  });

  it('should clear all disabled integrations', () => {
    disableIntegration('Integration1');
    disableIntegration('Integration2');

    expect(isIntegrationDisabled('Integration1')).toBe(true);
    expect(isIntegrationDisabled('Integration2')).toBe(true);

    clearDisabledIntegrations();

    expect(isIntegrationDisabled('Integration1')).toBe(false);
    expect(isIntegrationDisabled('Integration2')).toBe(false);
  });
});
