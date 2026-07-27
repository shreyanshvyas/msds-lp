/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LEAD_WEBHOOK_URL?: string;
  readonly VITE_ANALYTICS_ID?: string;
  readonly VITE_APPLY_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
