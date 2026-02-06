/**
 * Initialize and send deprecation warnings
 * This file can be called on application startup to notify users of deprecated features
 */

import { deprecationManager } from './deprecationManager';

/**
 * Initialize all active deprecation notices
 * Call this function once when the application starts
 */
export function initializeDeprecations(): void {
  console.log('🔧 Initializing deprecation notices...');
  
  // Add any active deprecation notices here
  // Example (uncomment when needed):
  
  /*
  deprecationManager.registerDeprecation({
    featureName: 'Example Deprecated Feature',
    deprecationDate: new Date('2024-01-01'),
    removalDate: new Date('2024-06-01'),
    reason: 'This feature is being replaced with a better alternative.',
    alternativeFeature: 'Use the new feature instead.',
    migrationGuide: 'Follow these steps to migrate...',
    impactLevel: 'medium',
    recipientEmails: ['nihal.nihalani@gmail.com']
  });
  */
  
  console.log('✅ Deprecation system initialized');
}

/**
 * Send pending deprecation notifications
 * This can be called manually or scheduled via cron job
 */
export async function sendPendingDeprecationNotifications(): Promise<void> {
  console.log('📧 Sending pending deprecation notifications...');
  
  const result = await deprecationManager.sendAllPendingNotifications();
  
  console.log(`✅ Sent ${result.sent} notifications, ${result.failed} failed`);
  
  if (result.failed > 0) {
    console.warn('⚠️ Some deprecation notifications failed to send');
  }
}

/**
 * Log active deprecations to console
 * Useful for debugging and monitoring
 */
export function logActiveDeprecations(): void {
  const active = deprecationManager.getActiveDeprecations();
  
  if (active.length === 0) {
    console.log('✅ No active deprecations');
    return;
  }
  
  console.log(`\n⚠️ Active Deprecations (${active.length}):\n`);
  
  active.forEach((dep, index) => {
    console.log(`${index + 1}. ${dep.featureName}`);
    console.log(`   Impact: ${dep.impactLevel}`);
    console.log(`   Removal: ${dep.removalDate.toLocaleDateString()}`);
    console.log(`   Notified: ${dep.notificationSent ? 'Yes' : 'No'}`);
    console.log('');
  });
}

/**
 * Check for upcoming deprecations (within 30 days)
 * Returns true if there are urgent deprecations
 */
export function checkUpcomingDeprecations(): boolean {
  const upcoming = deprecationManager.getUpcomingDeprecations(30);
  
  if (upcoming.length > 0) {
    console.warn(`\n⚠️ WARNING: ${upcoming.length} feature(s) will be removed within 30 days:\n`);
    
    upcoming.forEach((dep) => {
      const daysUntilRemoval = Math.ceil(
        (dep.removalDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      );
      
      console.warn(`- ${dep.featureName} (${daysUntilRemoval} days)`);
    });
    
    console.warn('');
    return true;
  }
  
  return false;
}
