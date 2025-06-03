/**
 * Helper function to transform VS Code URLs for self-hosted deployments
 *
 * This function checks if a VS Code URL points to localhost and replaces it with
 * the current window's hostname if they don't match. It also handles custom domain
 * transformations for self-hosted deployments.
 *
 * @param vsCodeUrl The original VS Code URL from the backend
 * @returns The transformed URL with the correct hostname
 */
export function transformVSCodeUrl(vsCodeUrl: string | null): string | null {
  if (!vsCodeUrl) return null;

  try {
    const url = new URL(vsCodeUrl);
    const currentHostname = window.location.hostname;
    const currentProtocol = window.location.protocol;

    // Check if the URL points to localhost or container hostname
    if (
      (url.hostname === "localhost" || url.hostname.includes("openhands")) &&
      currentHostname !== "localhost"
    ) {
      // For self-hosted deployments, use the current hostname
      url.hostname = currentHostname;
      url.protocol = currentProtocol;
      
      // For custom domains, ensure we use the proper proxy path
      if (currentHostname !== "localhost" && !currentHostname.includes("127.0.0.1")) {
        // Transform to use nginx proxy path for VS Code
        const vscodeProxyUrl = `${currentProtocol}//${currentHostname}/vscode/`;
        return vscodeProxyUrl;
      }
    }

    return url.toString();
  } catch (error) {
    console.warn("Failed to transform VS Code URL:", error);
    // Silently handle the error and return the original URL
    return vsCodeUrl;
  }
}