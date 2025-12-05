import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_BASE_URL =
  import.meta.env.VITE_REPORT_SERVICE_URL ?? "http://localhost:8089";

interface Report {
  id: number;
  rideId: number;
  reason: string;
  createdAt: string; // viene como ISO string del backend
}

export const ReportListPage: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/reports`);
        if (!res.ok) throw new Error("Error al obtener los reportes");
        const data: Report[] = await res.json();
        setReports(data);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Error desconocido";
        setError(msg);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const formatDate = (iso: string | undefined) => {
    if (!iso) return "No disponible";
    const d = new Date(iso);
    return isNaN(d.getTime()) ? "No disponible" : d.toLocaleString();
  };

  if (loading) {
    return <p style={{ textAlign: "center" }}>Cargando reportes...</p>;
  }

  if (error) {
    return (
      <p style={{ textAlign: "center", color: "red" }}>
        Error al cargar reportes: {error}
      </p>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "2rem auto", padding: "2rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "2rem",
        }}
      >
        <h1 style={{ margin: 0 }}>Reportes de Viajes</h1>
        <Link
          to="/reports/create"
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#007bff",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
            fontWeight: "bold",
            marginLeft: "1rem"
          }}
        >
          Crear Nuevo Reporte
        </Link>
      </div>

      {reports.length === 0 && (
        <div
          style={{
            textAlign: "center",
            padding: "3rem",
            color: "#6c757d",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
            border: "1px solid #dee2e6",
          }}
        >
          <h3>No hay reportes registrados</h3>
          <p>Crea tu primer reporte para comenzar.</p>
        </div>
      )}

      {reports.length > 0 &&
        reports.map((report) => (
          <div
            key={report.id}
            style={{
              backgroundColor: "#f8f9fa",
              padding: "1.5rem",
              borderRadius: "8px",
              border: "1px solid #dee2e6",
              marginBottom: "1rem",
            }}
          >
            <div
              style={{
                textAlign: "center",
                marginBottom: "1rem",
                fontWeight: "bold",
                fontSize: "1.2rem",
              }}
            >
              Reporte #{report.id}
            </div>

            <p style={{ margin: "0 0 0.75rem 0", color: "#495057" }}>
              <strong>Motivo:</strong> {report.reason}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "1.5rem",
                fontSize: "0.95rem",
                color: "#6c757d",
              }}
            >
              <span>
                <strong>ID del viaje:</strong> {report.rideId}
              </span>

              <span>
                <strong>Fecha:</strong> {formatDate(report.createdAt)}
              </span>
            </div>

            <div style={{ marginTop: "1.5rem", textAlign: "right" }}>
              <Link
                to={`/reports/${report.id}`}
                style={{
                  padding: "0.6rem 1.4rem",
                  backgroundColor: "#17a2b8",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "4px",
                  fontWeight: "bold",
                }}
              >
                Ver
              </Link>
            </div>
          </div>
        ))}

      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <Link
          to="/"
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "#28a745",
            color: "white",
            textDecoration: "none",
            borderRadius: "4px",
            fontWeight: "bold",
          }}
        >
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
};
