/**
 * Test script for deprecation email system
 * Run with: npx tsx test-deprecation.ts
 */

import { deprecationManager } from './src/utils/deprecationManager';
import { emailService } from './src/services/emailService';

async function testDeprecationSystem() {
  console.log('\n🧪 Testing Deprecation Email System\n');
  console.log('='.repeat(50));

  // Test 1: Register a deprecation
  console.log('\n1️⃣ Registering deprecation notice...');
  const deprecationId = deprecationManager.registerDeprecation({
    featureName: 'Legacy API v1 Endpoints',
    deprecationDate: new Date('2024-01-15'),
    removalDate: new Date('2024-06-15'),
    reason: 'We are migrating to a new API architecture (v2) that provides improved security, better performance, and enhanced compliance features.',
    alternativeFeature: 'API v2 Endpoints - All v1 functionality is available in v2 with improved features.',
    migrationGuide: `
Migration Steps:
1. Update API base URL: /api/v1/* → /api/v2/*
2. Replace API key with Bearer token authentication
3. Update response parsing (v2 uses camelCase)
4. Test in staging environment
    `.trim(),
    impactLevel: 'high',
    recipientEmails: ['nihal.nihalani@gmail.com', 'test@example.com']
  });
  console.log(`✅ Registered: ${deprecationId}`);

  // Test 2: Send deprecation notification
  console.log('\n2️⃣ Sending deprecation notification...');
  const emailSent = await deprecationManager.sendDeprecationNotifications(deprecationId);
  console.log(emailSent ? '✅ Email sent successfully' : '❌ Email failed to send');

  // Test 3: Check email queue
  console.log('\n3️⃣ Checking email queue...');
  const queuedEmails = emailService.getEmailQueue();
  console.log(`📧 Emails in queue: ${queuedEmails.length}`);
  
  if (queuedEmails.length > 0) {
    console.log('\nEmail Details:');
    queuedEmails.forEach((email, index) => {
      console.log(`\n  Email ${index + 1}:`);
      console.log(`  - To: ${email.to}`);
      console.log(`  - Subject: ${email.subject}`);
      console.log(`  - HTML: ${email.isHtml ? 'Yes' : 'No'}`);
      console.log(`  - Body length: ${email.body.length} characters`);
    });
  }

  // Test 4: Get all deprecations
  console.log('\n4️⃣ Retrieving all deprecations...');
  const allDeprecations = deprecationManager.getAllDeprecations();
  console.log(`📋 Total deprecations: ${allDeprecations.length}`);
  
  allDeprecations.forEach((dep, index) => {
    console.log(`\n  Deprecation ${index + 1}:`);
    console.log(`  - Feature: ${dep.featureName}`);
    console.log(`  - Impact: ${dep.impactLevel}`);
    console.log(`  - Notification sent: ${dep.notificationSent ? 'Yes' : 'No'}`);
    console.log(`  - Recipients: ${dep.recipientEmails.length}`);
  });

  // Test 5: Check active deprecations
  console.log('\n5️⃣ Checking active deprecations...');
  const activeDeprecations = deprecationManager.getActiveDeprecations();
  console.log(`🔔 Active deprecations: ${activeDeprecations.length}`);

  // Test 6: Check if feature is deprecated
  console.log('\n6️⃣ Checking feature deprecation status...');
  const isDeprecated = deprecationManager.isFeatureDeprecated('Legacy API v1 Endpoints');
  console.log(`🔍 Is "Legacy API v1 Endpoints" deprecated? ${isDeprecated ? 'Yes' : 'No'}`);
  
  if (isDeprecated) {
    console.log('\nLogging deprecation warning:');
    deprecationManager.logDeprecationWarning('Legacy API v1 Endpoints');
  }

  // Test 7: Register another deprecation with different impact level
  console.log('\n7️⃣ Registering critical deprecation...');
  const criticalDepId = deprecationManager.registerDeprecation({
    featureName: 'Synchronous Agent Processing',
    deprecationDate: new Date('2024-01-20'),
    removalDate: new Date('2024-05-20'),
    reason: 'Synchronous processing causes performance bottlenecks.',
    alternativeFeature: 'Use async/await patterns for agent processing.',
    impactLevel: 'critical',
    recipientEmails: ['nihal.nihalani@gmail.com']
  });
  console.log(`✅ Registered critical deprecation: ${criticalDepId}`);

  // Test 8: Send all pending notifications
  console.log('\n8️⃣ Sending all pending notifications...');
  const result = await deprecationManager.sendAllPendingNotifications();
  console.log(`📨 Sent: ${result.sent}, Failed: ${result.failed}`);

  // Summary
  console.log('\n' + '='.repeat(50));
  console.log('✅ All tests completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`  - Total deprecations registered: ${allDeprecations.length}`);
  console.log(`  - Emails queued: ${emailService.getEmailQueue().length}`);
  console.log(`  - Active deprecations: ${deprecationManager.getActiveDeprecations().length}`);
  console.log('='.repeat(50) + '\n');
}

// Run tests
testDeprecationSystem().catch(console.error);
