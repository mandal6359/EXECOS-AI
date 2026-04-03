/**
 * Clerk appearance configuration
 * Used to customize the look and feel of Clerk authentication components
 */

export const clerkAppearance = {
  variables: {
    colorPrimary: '#6c47ff',
    colorBackground: '#ffffff',
    colorForeground: '#1f2937',
    colorInputBackground: '#f9fafb',
    colorInputBorder: '#e5e7eb',
    borderRadius: '0.5rem',
  },
  options: {
    logoImageUrl: '/logo.png', // Replace with your actual logo path
    logoPlacement: 'inside' as const,
    socialButtonsVariant: 'iconButton' as const,
    socialButtonsPlacement: 'bottom' as const,
    showOptionalFields: false,
  },
}
