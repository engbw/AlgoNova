type AlgoErrorOptions = {
  mechanism?: "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";
  handled?: boolean;
  severity?: "error" | "warning" | "info";
};

// NOTE: `__lovableEvents` is a platform-injected global provided by the
// hosting runtime. The name is a runtime contract and must not be renamed.
type PlatformEvents = {
  captureException?: (
    error: unknown,
    context?: Record<string, unknown>,
    options?: AlgoErrorOptions,
  ) => void;
};

declare global {
  interface Window {
    __lovableEvents?: PlatformEvents;
  }
}

export function reportAlgoError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context,
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error",
    },
  );
}
