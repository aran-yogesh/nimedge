/**
 * Email Service for sending deprecation warnings and notifications
 */

export interface EmailConfig {
  to: string;
  subject: string;
  body: string;
  isHtml?: boolean;
}

export interface DeprecationWarning {
  featureName: string;
  deprecationDate: Date;
  removalDate: Date;
  reason: string;
  alternativeFeature?: string;
  migrationGuide?: string;
  impactLevel: 'low' | 'medium' | 'high' | 'critical';
}

export class EmailService {
  private static instance: EmailService;
  private emailQueue: EmailConfig[] = [];

  private constructor() {}

  static getInstance(): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService();
    }
    return EmailService.instance;
  }

  /**
   * Send a deprecation warning email
   */
  async sendDeprecationWarning(
    recipientEmail: string,
    warning: DeprecationWarning
  ): Promise<boolean> {
    try {
      const emailConfig: EmailConfig = {
        to: recipientEmail,
        subject: `⚠️ Deprecation Notice: ${warning.featureName}`,
        body: this.generateDeprecationEmailBody(warning),
        isHtml: true
      };

      // In production, this would integrate with an email service provider (SendGrid, AWS SES, etc.)
      // For now, we'll log and queue the email
      console.log('📧 Deprecation Email Queued:', {
        to: emailConfig.to,
        subject: emailConfig.subject,
        impactLevel: warning.impactLevel
      });

      this.emailQueue.push(emailConfig);
      
      // Simulate email sending
      return await this.sendEmail(emailConfig);
    } catch (error) {
      console.error('Failed to send deprecation warning email:', error);
      return false;
    }
  }

  /**
   * Generate HTML email body for deprecation warning
   */
  private generateDeprecationEmailBody(warning: DeprecationWarning): string {
    const impactColor = this.getImpactColor(warning.impactLevel);
    const formatDate = (date: Date) => date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });

    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Deprecation Notice</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
    <h1 style="color: white; margin: 0; font-size: 28px;">⚠️ Deprecation Notice</h1>
  </div>

  <div style="background: #ffffff; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 10px 10px; padding: 30px;">
    
    <div style="background: ${impactColor}15; border-left: 4px solid ${impactColor}; padding: 15px; margin-bottom: 25px; border-radius: 4px;">
      <p style="margin: 0; font-weight: 600; color: ${impactColor}; text-transform: uppercase; font-size: 12px;">
        ${warning.impactLevel} Impact
      </p>
    </div>

    <h2 style="color: #2d3748; margin-top: 0;">Feature Deprecation: ${warning.featureName}</h2>
    
    <p style="font-size: 16px; color: #4a5568;">
      We're writing to inform you that <strong>${warning.featureName}</strong> has been marked for deprecation and will be removed in an upcoming release.
    </p>

    <div style="background: #f7fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
      <h3 style="margin-top: 0; color: #2d3748; font-size: 18px;">📅 Timeline</h3>
      <ul style="list-style: none; padding: 0; margin: 0;">
        <li style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">
          <strong>Deprecation Date:</strong> ${formatDate(warning.deprecationDate)}
        </li>
        <li style="padding: 8px 0;">
          <strong>Planned Removal:</strong> ${formatDate(warning.removalDate)}
        </li>
      </ul>
    </div>

    <h3 style="color: #2d3748; font-size: 18px;">📝 Reason for Deprecation</h3>
    <p style="color: #4a5568;">
      ${warning.reason}
    </p>

    ${warning.alternativeFeature ? `
    <div style="background: #ebf8ff; border-left: 4px solid #3182ce; padding: 15px; border-radius: 4px; margin: 20px 0;">
      <h3 style="margin-top: 0; color: #2c5282; font-size: 18px;">✨ Recommended Alternative</h3>
      <p style="color: #2d3748; margin-bottom: 0;">
        ${warning.alternativeFeature}
      </p>
    </div>
    ` : ''}

    ${warning.migrationGuide ? `
    <h3 style="color: #2d3748; font-size: 18px;">🔄 Migration Guide</h3>
    <div style="background: #f7fafc; padding: 15px; border-radius: 4px; font-family: monospace; font-size: 14px; color: #2d3748; overflow-x: auto;">
      ${warning.migrationGuide}
    </div>
    ` : ''}

    <div style="background: #fef5e7; border: 1px solid #f9e79f; padding: 15px; border-radius: 4px; margin-top: 25px;">
      <p style="margin: 0; color: #7d6608;">
        <strong>⚡ Action Required:</strong> Please update your implementation before the removal date to avoid service disruption.
      </p>
    </div>

    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
      <h3 style="color: #2d3748; font-size: 18px;">Need Help?</h3>
      <p style="color: #4a5568; margin-bottom: 5px;">
        If you have questions about this deprecation or need assistance with migration:
      </p>
      <ul style="color: #4a5568;">
        <li>Check our documentation at <a href="https://github.com/nihalnihalani/NIMEdge" style="color: #3182ce;">GitHub Repository</a></li>
        <li>Contact support at <a href="mailto:nihal.nihalani@gmail.com" style="color: #3182ce;">nihal.nihalani@gmail.com</a></li>
      </ul>
    </div>

  </div>

  <div style="text-align: center; padding: 20px; color: #718096; font-size: 14px;">
    <p style="margin: 5px 0;">NIMEdge - AI Governance Platform</p>
    <p style="margin: 5px 0;">Enterprise-grade AI safety and compliance monitoring</p>
  </div>

</body>
</html>
    `.trim();
  }

  /**
   * Get color for impact level
   */
  private getImpactColor(level: string): string {
    const colors: Record<string, string> = {
      low: '#38a169',
      medium: '#d69e2e',
      high: '#dd6b20',
      critical: '#e53e3e'
    };
    return colors[level] || colors.medium;
  }

  /**
   * Send email (placeholder for actual email service integration)
   */
  private async sendEmail(config: EmailConfig): Promise<boolean> {
    // In production, integrate with:
    // - SendGrid: await sgMail.send(config)
    // - AWS SES: await ses.sendEmail(config)
    // - Nodemailer: await transporter.sendMail(config)
    
    // For now, simulate successful sending
    console.log('📧 Email sent successfully:', {
      to: config.to,
      subject: config.subject
    });
    
    return true;
  }

  /**
   * Get queued emails (for testing/debugging)
   */
  getEmailQueue(): EmailConfig[] {
    return [...this.emailQueue];
  }

  /**
   * Clear email queue
   */
  clearEmailQueue(): void {
    this.emailQueue = [];
  }

  /**
   * Send bulk deprecation warnings
   */
  async sendBulkDeprecationWarnings(
    recipients: string[],
    warning: DeprecationWarning
  ): Promise<{ sent: number; failed: number }> {
    let sent = 0;
    let failed = 0;

    for (const recipient of recipients) {
      const success = await this.sendDeprecationWarning(recipient, warning);
      if (success) {
        sent++;
      } else {
        failed++;
      }
    }

    return { sent, failed };
  }
}

export const emailService = EmailService.getInstance();
