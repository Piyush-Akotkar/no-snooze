/**
 * API Utility Helper for Native (Capacitor) and Web Environments.
 * Ensures relative URLs work seamlessly on the native platforms by 
 * mapping them to the absolute hosted Cloud Run service endpoint.
 */

export function getApiUrl(endpoint: string): string {
  // If the user has configured an explicit Vite env variable (e.g. at compile time)
  const envBase = (import.meta as any).env?.VITE_API_BASE;
  if (envBase) {
    return `${envBase}${endpoint}`;
  }

  const origin = window.location.origin;
  
  // Detect if we are running in a native mobile Webview, local dev server on device, 
  // or restricted file/custom schemes.
  const isCapacitor = (window as any).Capacitor !== undefined;
  const isNativeScheme = 
    origin.startsWith('capacitor://') || 
    origin.startsWith('app://') || 
    origin.startsWith('file:') ||
    origin.startsWith('ionic://');
  
  const isDevHost = origin.includes('localhost') || origin.includes('127.0.0.1');

  // If we are native or running on local dev scheme without standard HTTPS origin
  if (isCapacitor || isNativeScheme) {
    // Standard absolute production API url deployed on Cloud Run
    const fallbackProdUrl = 'https://ais-pre-b2lf4535fhc4lthooidkel-867325983385.asia-east1.run.app';
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    return `${fallbackProdUrl}${cleanEndpoint}`;
  }

  // Fallback to standard web relative resolutions
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${origin}${cleanEndpoint}`;
}
