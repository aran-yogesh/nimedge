# Deprecation Warning System

## Overview

NIMEdge includes a comprehensive deprecation warning system that allows developers to notify users about deprecated features and provide migration guidance via email.

## Features

- 📧 **HTML Email Templates** - Beautiful, responsive deprecation notices
- ⚡ **Impact Levels** - Categorize deprecations by severity (low, medium, high, critical)
- 📅 **Timeline Management** - Track deprecation and removal dates
- 🔄 **Migration Guides** - Include step-by-step migration instructions
- 📊 **Bulk Notifications** - Send to multiple recipients
- 🔍 **Active Tracking** - Monitor which features are deprecated

## Quick Start

### 1. Register a Deprecation

```typescript
import { deprecationManager } from './utils/deprecationManager';

const deprecationId = deprecationManager.registerDeprecation({
  featureName: 'Legacy API v1',
  deprecationDate: new Date('2024-01-15'),
  removalDate: new Date('2024-06-15'),
  reason: 'Migrating to improved v2 API with better security',
  alternativeFeature: 'API v2 - Use /api/v2/* endpoints',
  migrationGuide: 'Update your API calls from /api/v1/* to /api/v2/*',
  impactLevel: 'high',
  recipientEmails: ['user@example.com']
});
```

### 2. Send Notification Emails

```typescript
// Send a single deprecation notification
await deprecationManager.sendDeprecationNotifications(deprecationId);

// Or send all pending notifications
await deprecationManager.sendAllPendingNotifications();
```

### 3. Check if Feature is Deprecated

```typescript
if (deprecationManager.isFeatureDeprecated('Legacy API v1')) {
  deprecationManager.logDeprecationWarning('Legacy API v1');
}
```

## API Reference

### DeprecationManager

#### `registerDeprecation(config)`

Register a new deprecation notice.

**Parameters:**
- `featureName` (string) - Name of the deprecated feature
- `deprecationDate` (Date) - When the feature was deprecated
- `removalDate` (Date) - When the feature will be removed
- `reason` (string) - Why the feature is being deprecated
- `alternativeFeature` (string, optional) - Recommended alternative
- `migrationGuide` (string, optional) - Step-by-step migration instructions
- `impactLevel` ('low' | 'medium' | 'high' | 'critical') - Severity of deprecation
- `recipientEmails` (string[], optional) - Email addresses to notify

**Returns:** `string` - Deprecation ID

#### `sendDeprecationNotifications(deprecationId)`

Send email notifications for a specific deprecation.

**Parameters:**
- `deprecationId` (string) - ID of the deprecation

**Returns:** `Promise<boolean>` - Success status

#### `getAllDeprecations()`

Get all registered deprecation notices.

**Returns:** `DeprecationNotification[]`

#### `getActiveDeprecations()`

Get deprecation notices that haven't reached removal date.

**Returns:** `DeprecationNotification[]`

#### `getUpcomingDeprecations(daysAhead)`

Get deprecations scheduled for removal within specified days.

**Parameters:**
- `daysAhead` (number, default: 30) - Number of days to look ahead

**Returns:** `DeprecationNotification[]`

#### `isFeatureDeprecated(featureName)`

Check if a feature is deprecated.

**Parameters:**
- `featureName` (string) - Name of the feature

**Returns:** `boolean`

#### `logDeprecationWarning(featureName)`

Log deprecation warning to console.

**Parameters:**
- `featureName` (string) - Name of the feature

## Email Service

### EmailService

The email service handles sending deprecation warnings with beautiful HTML templates.

#### `sendDeprecationWarning(recipientEmail, warning)`

Send a deprecation warning email to a single recipient.

**Parameters:**
- `recipientEmail` (string) - Recipient email address
- `warning` (DeprecationWarning) - Warning details

**Returns:** `Promise<boolean>` - Success status

#### `sendBulkDeprecationWarnings(recipients, warning)`

Send deprecation warnings to multiple recipients.

**Parameters:**
- `recipients` (string[]) - Array of email addresses
- `warning` (DeprecationWarning) - Warning details

**Returns:** `Promise<{ sent: number; failed: number }>`

## Examples

See `src/utils/deprecationExamples.ts` for complete usage examples:

```typescript
import { 
  deprecateLegacyApiEndpoint,
  deprecateOldConfigFormat,
  sendAllExampleDeprecationNotifications 
} from './utils/deprecationExamples';

// Register and send deprecation notices
await sendAllExampleDeprecationNotifications();
```

## Email Template

The deprecation email includes:

- **Impact Level Badge** - Color-coded severity indicator
- **Feature Name** - Clear identification of deprecated feature
- **Timeline** - Deprecation and removal dates
- **Reason** - Explanation for deprecation
- **Alternative Feature** - Recommended replacement (if available)
- **Migration Guide** - Step-by-step instructions (if available)
- **Action Required** - Clear call-to-action
- **Support Information** - How to get help

## Impact Levels

| Level | Color | Usage |
|-------|-------|-------|
| **Low** | Green | Minor features, rarely used functionality |
| **Medium** | Yellow | Commonly used features with easy alternatives |
| **High** | Orange | Core features requiring migration effort |
| **Critical** | Red | Critical features requiring immediate action |

## Best Practices

1. **Early Warning** - Notify users well in advance (at least 3-6 months)
2. **Clear Alternatives** - Always provide alternative solutions
3. **Migration Guides** - Include detailed migration instructions
4. **Gradual Deprecation** - Use appropriate impact levels
5. **Monitor Usage** - Track feature usage before removal
6. **Documentation** - Update docs alongside deprecation notices

## Integration with Email Providers

In production, integrate with email service providers:

```typescript
// Example: SendGrid integration
import sgMail from '@sendgrid/mail';

private async sendEmail(config: EmailConfig): Promise<boolean> {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  
  const msg = {
    to: config.to,
    from: 'noreply@nimedge.com',
    subject: config.subject,
    html: config.body,
  };
  
  try {
    await sgMail.send(msg);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
}
```

## Testing

The current implementation logs emails to console and queues them for inspection:

```typescript
import { emailService } from './services/emailService';

// Check queued emails
const queuedEmails = emailService.getEmailQueue();
console.log(`Emails in queue: ${queuedEmails.length}`);

// Clear queue
emailService.clearEmailQueue();
```

## Contributing

When adding new deprecations:

1. Register the deprecation with clear details
2. Set appropriate impact level and timeline
3. Provide migration guide if possible
4. Send notifications to affected users
5. Update documentation
6. Monitor and support users during transition

## Support

For questions or assistance:
- Email: nihal.nihalani@gmail.com
- GitHub: https://github.com/nihalnihalani/NIMEdge
- Documentation: See README.md
