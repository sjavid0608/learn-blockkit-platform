import assert from 'node:assert';
import { SF_COLORS, SF_TYPOGRAPHY, SF_SPACING, SF_SHADOWS, SF_BORDER_RADIUS } from './salesforce-theme';

// Test: SF_COLORS contains all required Salesforce brand colors
assert(SF_COLORS.primary === '#00A1DF', `Expected primary '#00A1DF', got '${SF_COLORS.primary}'`);
assert(SF_COLORS.secondary === '#00396B', `Expected secondary '#00396B', got '${SF_COLORS.secondary}'`);
assert(SF_COLORS.accent === '#FF6600', `Expected accent '#FF6600', got '${SF_COLORS.accent}'`);
assert(SF_COLORS.textPrimary === '#16325C', `Expected textPrimary '#16325C', got '${SF_COLORS.textPrimary}'`);
assert(SF_COLORS.textSecondary === '#54698D', `Expected textSecondary '#54698D', got '${SF_COLORS.textSecondary}'`);
assert(SF_COLORS.success === '#00A550', `Expected success '#00A550', got '${SF_COLORS.success}'`);
assert(SF_COLORS.warning === '#FF9900', `Expected warning '#FF9900', got '${SF_COLORS.warning}'`);
assert(SF_COLORS.error === '#C23030', `Expected error '#C23030', got '${SF_COLORS.error}'`);
assert(SF_COLORS.background === '#F7F9FB', `Expected background '#F7F9FB', got '${SF_COLORS.background}'`);
assert(SF_COLORS.cardBackground === '#FFFFFF', `Expected cardBackground '#FFFFFF', got '${SF_COLORS.cardBackground}'`);
assert(SF_COLORS.border === '#E8E9E9', `Expected border '#E8E9E9', got '${SF_COLORS.border}'`);

// Test: SF_TYPOGRAPHY has correct font family and sizes
assert(SF_TYPOGRAPHY.fontFamily.includes('Salesforce Sans'), 'Font family should include Salesforce Sans');
assert(SF_TYPOGRAPHY.fontSize.small === '12px', `Expected small '12px', got '${SF_TYPOGRAPHY.fontSize.small}'`);
assert(SF_TYPOGRAPHY.fontSize.body === '14px', `Expected body '14px', got '${SF_TYPOGRAPHY.fontSize.body}'`);
assert(SF_TYPOGRAPHY.fontSize.subheading === '16px', `Expected subheading '16px', got '${SF_TYPOGRAPHY.fontSize.subheading}'`);
assert(SF_TYPOGRAPHY.fontSize.heading === '18px', `Expected heading '18px', got '${SF_TYPOGRAPHY.fontSize.heading}'`);
assert(SF_TYPOGRAPHY.fontSize.title === '24px', `Expected title '24px', got '${SF_TYPOGRAPHY.fontSize.title}'`);

// Test: SF_SPACING has correct scale
assert(SF_SPACING.xs === '4px', `Expected xs '4px', got '${SF_SPACING.xs}'`);
assert(SF_SPACING.sm === '8px', `Expected sm '8px', got '${SF_SPACING.sm}'`);
assert(SF_SPACING.md === '12px', `Expected md '12px', got '${SF_SPACING.md}'`);
assert(SF_SPACING.lg === '16px', `Expected lg '16px', got '${SF_SPACING.lg}'`);
assert(SF_SPACING.xl === '24px', `Expected xl '24px', got '${SF_SPACING.xl}'`);
assert(SF_SPACING.xxl === '32px', `Expected xxl '32px', got '${SF_SPACING.xxl}'`);

// Test: SF_SHADOWS has definitions
assert(typeof SF_SHADOWS.card === 'string', 'Should have card shadow');
assert(typeof SF_SHADOWS.elevated === 'string', 'Should have elevated shadow');
assert(typeof SF_SHADOWS.dropdown === 'string', 'Should have dropdown shadow');

// Test: SF_BORDER_RADIUS has definitions
assert(typeof SF_BORDER_RADIUS.small === 'string', 'Should have small border radius');
assert(typeof SF_BORDER_RADIUS.medium === 'string', 'Should have medium border radius');
assert(typeof SF_BORDER_RADIUS.large === 'string', 'Should have large border radius');

console.log('All salesforce-theme tests passed!');
