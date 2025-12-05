import React, { useState } from "react";

interface ReportFormData {
  rideId: number | "";
  reason: string;
}

const API_BASE_URL =
  import.meta.env.VITE_REPORT_SERVICE_URL ?? "http://localhost:8089";

export const ReportCreatePage: React.FC = () => {
  const [formData, setFormData] = useState<ReportFormData>({
    rideId: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "rideId" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const payload = {
        rideId: Number(formData.rideId),
        reason: formData.reason.trim(),
      };

      const res = await fetch(`${API_BASE_URL}/api/reports`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Error al crear el reporte");
      }

      const created = await res.json();
      console.log("Reporte creado:", created);
      alert("Reporte creado correctamente");
      window.location.href = "/reports";
    } catch (err) {
      console.error(err);
      const message =
        err instanceof Error
          ? err.message
          : "Error inesperado al crear el reporte";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto", padding: "2rem" }}>
      <h1 style={{ textAlign: "center", marginBottom: "2rem" }}>
        Reportar usuario en un viaje
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#f8f9fa",
          padding: "2rem",
          borderRadius: "8px",
          border: "1px solid #dee2e6",
        }}
      >
        {/* Ride ID */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="rideId"
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "bold",
            }}
          >
            ID del viaje (rideId) *
          </label>
          <input
            type="number"
            id="rideId"
            name="rideId"
            value={formData.rideId}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "0.75rem",
              border: "1px solid #ced4da",
              borderRadius: "4px",
              fontSize: "1rem",
            }}
            placeholder="Ej: 42"
          />
        </div>

        {/* Reason */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label
            htmlFor="reason"
            style={{
              display: "block",
              marginBottom: "0.5rem",
              fontWeight: "bold",
            }}
          >
            Motivo del reporte *
          </label>
          <textarea
            id="reason"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            required
            rows={4}
            style={{
              width: "100%",
              padding: "0.75rem",
              border: "1px solid #ced4da",
              borderRadius: "4px",
              fontSize: "1rem",
              resize: "vertical",
            }}
            placeholder="Ej: Exceso de velocidad, comportamiento peligroso..."
          />
        </div>

        {error && (
          <p style={{ color: "red", marginBottom: "1rem" }}>{error}</p>
        )}

        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "0.75rem 2rem",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1rem",
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? "Enviando..." : "Crear reporte"}
          </button>

          <a
            href="/reports"
            style={{
              padding: "0.75rem 2rem",
              backgroundColor: "#6c757d",
              color: "white",
              textDecoration: "none",
              borderRadius: "4px",
              fontWeight: "bold",
              fontSize: "1rem",
            }}
          >
            Cancelar
          </a>
        </div>
      </form>
    </div>
  );
};
