/**
 * Registry to track disabled integrations.
 * This is used to prevent duplicate instrumentation when higher-level integrations
 * (like LangChain) already instrument the underlying libraries (like OpenAI, Anthropic, etc.)
 */

const DISABLED_INTEGRATIONS = new Set<string>();

/**
 * Mark an integration as disabled to prevent its instrumentation from being set up.
 * @param integrationName The name of the integration to disable
 */
export function disableIntegration(integrationName: string): void {
  DISABLED_INTEGRATIONS.add(integrationName);
}

/**
 * Check if an integration has been disabled.
 * @param integrationName The name of the integration to check
 * @returns true if the integration is disabled
 */
export function isIntegrationDisabled(integrationName: string): boolean {
  return DISABLED_INTEGRATIONS.has(integrationName);
}

/**
 * Remove an integration from the disabled list.
 * @param integrationName The name of the integration to enable
 */
export function enableIntegration(integrationName: string): void {
  DISABLED_INTEGRATIONS.delete(integrationName);
}

/** Exported only for tests. */
export function clearDisabledIntegrations(): void {
  DISABLED_INTEGRATIONS.clear();
}
