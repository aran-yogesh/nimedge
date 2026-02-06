import { emailService, DeprecationWarning } from '../services/emailService';
import { DeprecationNotification } from '../types';

/**
 * Deprecation Manager - Handles deprecation warnings and notifications
 */
export class DeprecationManager {
  private static instance: DeprecationManager;
  private deprecations: Map<string, DeprecationNotification> = new Map();
  private defaultAdminEmail = 'nihal.nihalani@gmail.com';

  private constructor() {
    // Initialize with any existing deprecation notices
    this.initializeDeprecations();
  }

  static getInstance(): DeprecationManager {
    if (!DeprecationManager.instance) {
      DeprecationManager.instance = new DeprecationManager();
    }
    return DeprecationManager.instance;
  }

  /**
   * Initialize deprecation notices
   */
  private initializeDeprecations(): void {
    // Example: Add any current deprecation notices here
    // This method can be expanded to load from a configuration file or database
    
    // Example deprecation notice (can be uncommented when needed):
    /*
    this.registerDeprecation({
      featureName: 'Legacy API Endpoints',
      deprecationDate: new Date('2024-01-01'),
      removalDate: new Date('2024-06-01'),
      reason: 'We are migrating to a new, more secure API architecture with improved performance and better compliance features.',
      alternativeFeature: 'Please migrate to the new v2 API endpoints. All legacy endpoints are now available with /v2/ prefix.',
      migrationGuide: 'Update your API calls:\nOLD: /api/interactions\nNEW: /api/v2/interactions',
      impactLevel: 'high',
      recipientEmails: [this.defaultAdminEmail]
    });
    */
  }

  /**
   * Register a new deprecation notice
   */
  registerDeprecation(config: {
    featureName: string;
    deprecationDate: Date;
    removalDate: Date;
    reason: string;
    alternativeFeature?: string;
    migrationGuide?: string;
    impactLevel: 'low' | 'medium' | 'high' | 'critical';
    recipientEmails?: string[];
  }): string {
    const id = `dep_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const deprecation: DeprecationNotification = {
      id,
      featureName: config.featureName,
      deprecationDate: config.deprecationDate,
      removalDate: config.removalDate,
      reason: config.reason,
      alternativeFeature: config.alternativeFeature,
      migrationGuide: config.migrationGuide,
      impactLevel: config.impactLevel,
      notificationSent: false,
      recipientEmails: config.recipientEmails || [this.defaultAdminEmail],
      timestamp: new Date()
    };

    this.deprecations.set(id, deprecation);
    
    console.log(`⚠️ Deprecation registered: ${config.featureName} (ID: ${id})`);
    
    return id;
  }

  /**
   * Send deprecation notification emails
   */
  async sendDeprecationNotifications(deprecationId: string): Promise<boolean> {
    const deprecation = this.deprecations.get(deprecationId);
    
    if (!deprecation) {
      console.error(`Deprecation not found: ${deprecationId}`);
      return false;
    }

    if (deprecation.notificationSent) {
      console.warn(`Deprecation notification already sent for: ${deprecation.featureName}`);
      return true;
    }

    const warning: DeprecationWarning = {
      featureName: deprecation.featureName,
      deprecationDate: deprecation.deprecationDate,
      removalDate: deprecation.removalDate,
      reason: deprecation.reason,
      alternativeFeature: deprecation.alternativeFeature,
      migrationGuide: deprecation.migrationGuide,
      impactLevel: deprecation.impactLevel
    };

    try {
      const result = await emailService.sendBulkDeprecationWarnings(
        deprecation.recipientEmails,
        warning
      );

      console.log(`📧 Deprecation emails sent: ${result.sent} successful, ${result.failed} failed`);

      // Mark as sent
      deprecation.notificationSent = true;
      this.deprecations.set(deprecationId, deprecation);

      return result.failed === 0;
    } catch (error) {
      console.error('Failed to send deprecation notifications:', error);
      return false;
    }
  }

  /**
   * Send all pending deprecation notifications
   */
  async sendAllPendingNotifications(): Promise<{ sent: number; failed: number }> {
    let sent = 0;
    let failed = 0;

    for (const [id, deprecation] of this.deprecations.entries()) {
      if (!deprecation.notificationSent) {
        const success = await this.sendDeprecationNotifications(id);
        if (success) {
          sent++;
        } else {
          failed++;
        }
      }
    }

    return { sent, failed };
  }

  /**
   * Get all deprecation notices
   */
  getAllDeprecations(): DeprecationNotification[] {
    return Array.from(this.deprecations.values());
  }

  /**
   * Get active deprecation notices (not yet removed)
   */
  getActiveDeprecations(): DeprecationNotification[] {
    const now = new Date();
    return Array.from(this.deprecations.values())
      .filter(dep => dep.removalDate > now);
  }

  /**
   * Get upcoming deprecations (within next 30 days)
   */
  getUpcomingDeprecations(daysAhead: number = 30): DeprecationNotification[] {
    const now = new Date();
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + daysAhead);

    return Array.from(this.deprecations.values())
      .filter(dep => dep.removalDate > now && dep.removalDate <= futureDate);
  }

  /**
   * Check if a feature is deprecated
   */
  isFeatureDeprecated(featureName: string): boolean {
    return Array.from(this.deprecations.values())
      .some(dep => dep.featureName === featureName);
  }

  /**
   * Log deprecation warning to console
   */
  logDeprecationWarning(featureName: string): void {
    const deprecation = Array.from(this.deprecations.values())
      .find(dep => dep.featureName === featureName);

    if (deprecation) {
      console.warn(
        `⚠️ DEPRECATION WARNING: ${featureName}\n` +
        `Deprecated on: ${deprecation.deprecationDate.toLocaleDateString()}\n` +
        `Removal date: ${deprecation.removalDate.toLocaleDateString()}\n` +
        `Reason: ${deprecation.reason}\n` +
        (deprecation.alternativeFeature ? `Alternative: ${deprecation.alternativeFeature}\n` : '')
      );
    }
  }

  /**
   * Remove a deprecation notice (after feature is removed)
   */
  removeDeprecation(deprecationId: string): boolean {
    return this.deprecations.delete(deprecationId);
  }

  /**
   * Clear all deprecations
   */
  clearAllDeprecations(): void {
    this.deprecations.clear();
  }
}

export const deprecationManager = DeprecationManager.getInstance();
