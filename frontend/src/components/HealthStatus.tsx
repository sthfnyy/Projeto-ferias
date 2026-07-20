import { useEffect, useState } from "react";

import { getHealthStatus } from "../services/healthService";
import type { HealthResponse } from "../types/health";

type RequestStatus = "loading" | "success" | "error";

export function HealthStatus() {
  const [requestStatus, setRequestStatus] = useState<RequestStatus>("loading");
  const [health, setHealth] = useState<HealthResponse | null>(null);

  useEffect(() => {
    let componentIsMounted = true;

    async function checkApi() {
      try {
        const response = await getHealthStatus();

        if (componentIsMounted) {
          setHealth(response);
          setRequestStatus("success");
        }
      } catch {
        if (componentIsMounted) {
          setRequestStatus("error");
        }
      }
    }

    void checkApi();

    return () => {
      componentIsMounted = false;
    };
  }, []);

  if (requestStatus === "loading") {
    return (
      <p role="status" className="text-vitality-muted">
        Verificando a conexão com a API...
      </p>
    );
  }

  if (requestStatus === "error") {
    return (
      <p role="alert" className="text-red-400">
        Não foi possível conectar à API.
      </p>
    );
  }

  return (
    <div role="status" className="space-y-1">
      <p className="font-semibold text-vitality-green">API conectada</p>
      <p className="text-sm text-vitality-muted">
        {health?.service} · versão {health?.version}
      </p>
    </div>
  );
}
