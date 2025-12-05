import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_BASE_URL =
  import.meta.env.VITE_REPORT_SERVICE_URL ?? "http://localhost:8089";

interface Report {
  reportId: number;
  rideId: number;
  reportDate: string;
  reason: string;
}

export const ReportDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/reports/${id}`);
        if (!res.ok) throw new Error("No se encontró el reporte");
        const data: Report = await res.json();
        setReport(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Error desconocido";
        setError(message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <p style={{ textAlign: "center" }}>Cargando...</p>;
  if (error) return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;
  if (!report) return <p>Reporte no encontrado.</p>;

  return (
    <div style={{ maxWidth: "700px", margin: "2rem auto", padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>
        Detalle del Reporte #{report.reportId}
      </h1>

      <div
        style={{
          backgroundColor: "#f8f9fa",
          padding: "1.5rem",
          borderRadius: "8px",
          border: "1px solid #dee2e6",
          marginBottom: "2rem",
        }}
      >
        <p>
          <strong>ID del viaje (rideId):</strong> {report.rideId}
        </p>
        <p>
          <strong>Motivo del reporte:</strong>
          <br />
          {report.reason}
        </p>

        <p>
          <strong>Fecha del reporte:</strong>{" "}
          {new Date(report.reportDate).toLocaleString()}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Link
          to={`/reports`}
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#007bff",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
            fontWeight: "bold",
          }}
        >
          Volver a Reportes
        </Link>

        <button
          onClick={() => window.print()}
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#17a2b8",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Imprimir
        </button>
      </div>
    </div>
  );
};
