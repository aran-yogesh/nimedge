/**
 * Deprecation warning utility for NIMEdge.
 *
 * Emits one-time console warnings for features that have been deprecated
 * so that developers integrating with, or extending, the platform are
 * aware of upcoming breaking changes.
 */

const _emitted = new Set<string>();

/**
 * Log a deprecation warning to the console.
 * Each unique `key` is only printed once per session to avoid log spam.
 *
 * @param key   A stable identifier so the same warning is not repeated.
 * @param message  Human-readable deprecation message.
 */
export function emitDeprecationWarning(key: string, message: string): void {
  if (_emitted.has(key)) return;
  _emitted.add(key);
  console.warn(`[NIMEdge DEPRECATION] ${message}`);
}

/**
 * Run all known deprecation checks.
 * Call this once at application startup (e.g. in main.tsx).
 */
export function checkDeprecations(): void {
  // --- Groq integration removed (v1.0.0) -----------------------------------
  emitDeprecationWarning(
    'groq-removed',
    'Groq LLM integration has been removed as of NIMEdge v1.0.0. ' +
    'Any references to the "groq" source type are no longer functional and ' +
    'will be removed entirely in v2.0.0. Please use "openai" instead.'
  );

  // --- Project rename from EthosLens to NIMEdge (v1.0.0) --------------------
  emitDeprecationWarning(
    'ethoslens-renamed',
    'The project has been renamed from "EthosLens" to "NIMEdge" as of v1.0.0. ' +
    'All EthosLens-branded APIs, package names, and references are deprecated ' +
    'and will be removed in v2.0.0.'
  );
}
