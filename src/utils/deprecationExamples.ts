/**
 * Deprecation Examples - Demonstrates how to use the deprecation system
 * 
 * This file contains example deprecation notices that can be activated
 * when features need to be deprecated.
 */

import { deprecationManager } from './deprecationManager';

/**
 * Example 1: Deprecate a legacy API endpoint
 */
export function deprecateLegacyApiEndpoint() {
  const deprecationId = deprecationManager.registerDeprecation({
    featureName: 'Legacy API v1 Endpoints',
    deprecationDate: new Date('2024-01-15'),
    removalDate: new Date('2024-06-15'),
    reason: 'We are migrating to a new API architecture (v2) that provides improved security, better performance, and enhanced compliance features. The legacy v1 endpoints lack modern security controls and do not fully support the latest regulatory frameworks.',
    alternativeFeature: 'API v2 Endpoints - All v1 functionality is available in v2 with improved features. Simply prefix your endpoints with /v2/ and update authentication headers to use Bearer tokens.',
    migrationGuide: `
Migration Steps:
1. Update API base URL: /api/v1/* → /api/v2/*
2. Replace API key authentication with Bearer token authentication
3. Update response parsing (v2 uses camelCase instead of snake_case)
4. Test all endpoints in staging environment
5. Monitor for any issues during the transition period

Example:
OLD: POST /api/v1/interactions { "user_input": "..." }
NEW: POST /api/v2/interactions { "userInput": "..." }
    `.trim(),
    impactLevel: 'high',
    recipientEmails: ['nihal.nihalani@gmail.com']
  });

  console.log(`Registered deprecation: ${deprecationId}`);
  return deprecationId;
}

/**
 * Example 2: Deprecate an old configuration format
 */
export function deprecateOldConfigFormat() {
  const deprecationId = deprecationManager.registerDeprecation({
    featureName: 'JSON Configuration Format',
    deprecationDate: new Date('2024-02-01'),
    removalDate: new Date('2024-08-01'),
    reason: 'The JSON configuration format is being replaced with YAML for better readability and support for comments. This will make configuration management easier and reduce errors.',
    alternativeFeature: 'YAML Configuration Format - Convert your existing config.json to config.yaml. The structure remains the same, but YAML provides better readability and allows inline documentation.',
    migrationGuide: `
Conversion Steps:
1. Install YAML parser: npm install js-yaml
2. Convert config.json to config.yaml format
3. Update config loading code to use YAML parser
4. Validate configuration with new schema validator

Tool available: npm run convert-config
    `.trim(),
    impactLevel: 'medium',
    recipientEmails: ['nihal.nihalani@gmail.com']
  });

  console.log(`Registered deprecation: ${deprecationId}`);
  return deprecationId;
}

/**
 * Example 3: Deprecate an old agent feature
 */
export function deprecateOldAgentBehavior() {
  const deprecationId = deprecationManager.registerDeprecation({
    featureName: 'Synchronous Agent Processing',
    deprecationDate: new Date('2024-01-20'),
    removalDate: new Date('2024-05-20'),
    reason: 'Synchronous agent processing causes performance bottlenecks and timeout issues. The new asynchronous processing model allows better resource utilization and improved throughput.',
    alternativeFeature: 'Asynchronous Agent Processing - All agents now support async/await patterns. Update your agent implementations to use async methods for better performance and scalability.',
    migrationGuide: `
Update your agent code:

OLD:
class MyAgent {
  process(interaction) {
    // synchronous processing
    return result;
  }
}

NEW:
class MyAgent {
  async process(interaction) {
    // asynchronous processing
    const result = await this.analyze(interaction);
    return result;
  }
}
    `.trim(),
    impactLevel: 'critical',
    recipientEmails: ['nihal.nihalani@gmail.com']
  });

  console.log(`Registered deprecation: ${deprecationId}`);
  return deprecationId;
}

/**
 * Example 4: Deprecate an old database schema
 */
export function deprecateOldDatabaseSchema() {
  const deprecationId = deprecationManager.registerDeprecation({
    featureName: 'Neo4j Schema v1',
    deprecationDate: new Date('2024-01-10'),
    removalDate: new Date('2024-07-10'),
    reason: 'The database schema is being updated to support new compliance requirements and improve query performance. Schema v2 includes optimized indexes and better relationship modeling.',
    alternativeFeature: 'Neo4j Schema v2 - Automatic migration tool available. Run the migration script to update your database structure without data loss.',
    migrationGuide: `
Migration Process:
1. Backup your database: npm run db:backup
2. Run migration: npm run db:migrate
3. Verify data integrity: npm run db:verify
4. Update application queries to use new schema

The migration is reversible if needed.
    `.trim(),
    impactLevel: 'high',
    recipientEmails: ['nihal.nihalani@gmail.com']
  });

  console.log(`Registered deprecation: ${deprecationId}`);
  return deprecationId;
}

/**
 * Send all example deprecation notifications
 */
export async function sendAllExampleDeprecationNotifications() {
  console.log('\n📧 Sending deprecation notification emails...\n');
  
  const id1 = deprecateLegacyApiEndpoint();
  const id2 = deprecateOldConfigFormat();
  const id3 = deprecateOldAgentBehavior();
  const id4 = deprecateOldDatabaseSchema();

  await deprecationManager.sendDeprecationNotifications(id1);
  await deprecationManager.sendDeprecationNotifications(id2);
  await deprecationManager.sendDeprecationNotifications(id3);
  await deprecationManager.sendDeprecationNotifications(id4);

  console.log('\n✅ All deprecation notifications sent!\n');
  
  // Display summary
  const allDeprecations = deprecationManager.getAllDeprecations();
  console.log(`Total deprecations registered: ${allDeprecations.length}`);
  console.log(`Active deprecations: ${deprecationManager.getActiveDeprecations().length}`);
  console.log(`Upcoming deprecations (30 days): ${deprecationManager.getUpcomingDeprecations(30).length}`);
}

/**
 * Check if you're using a deprecated feature
 */
export function checkFeatureDeprecation(featureName: string) {
  if (deprecationManager.isFeatureDeprecated(featureName)) {
    deprecationManager.logDeprecationWarning(featureName);
    return true;
  }
  return false;
}
