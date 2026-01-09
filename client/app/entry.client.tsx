import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";
import { HoneycombWebSDK } from '@honeycombio/opentelemetry-web';
import { getWebAutoInstrumentations } from '@opentelemetry/auto-instrumentations-web';
import { getSessionId } from './sessionManager';

// Initialize Honeycomb Web SDK
const sdk = new HoneycombWebSDK({
  apiKey: import.meta.env.VITE_HONEYCOMB_API_KEY || 'your_honeycomb_api_key_here',
  serviceName: 'library-client',
  sessionProvider: {
    getSessionId: () => {
      return getSessionId();
    }
  },
  instrumentations: [getWebAutoInstrumentations({
    '@opentelemetry/instrumentation-xml-http-request': {
      ignoreNetworkEvents: true,
      enabled: true,
      propagateTraceHeaderCorsUrls: [
        /.+/g
      ],
    },
    '@opentelemetry/instrumentation-fetch': {
      enabled: true,
      propagateTraceHeaderCorsUrls: [
        /.+/g
      ],
      ignoreNetworkEvents: true
    },
    '@opentelemetry/instrumentation-document-load': {
      enabled: true,
      ignoreNetworkEvents: true
    },
  })],
});

sdk.start();

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>
  );
});
