"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html>
      <body>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", gap: "16px", fontFamily: "sans-serif" }}>
          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Algo deu errado</h2>
          <p style={{ color: "#666" }}>Um erro inesperado ocorreu. Nossa equipe foi notificada.</p>
          <Button onClick={reset}>Tentar novamente</Button>
        </div>
      </body>
    </html>
  );
}
