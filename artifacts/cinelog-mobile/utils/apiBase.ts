export function getApiBaseUrl(): string {
  const domain = process.env.EXPO_PUBLIC_DOMAIN?.trim();
  if (!domain) {
    throw new Error(
      'EXPO_PUBLIC_DOMAIN must be configured with the current Spud website host.',
    );
  }

  return `https://${domain}`;
}
