"use client";

import { useState } from "react";
import { useClient } from "sanity";

type ExperienceRow = {
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  order: number;
};

export default function ExperienceImport() {
  const client = useClient({ apiVersion: "2025-01-01" });
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function parseRows(): ExperienceRow[] {
    return content
      .split(/\r?\n/)
      .filter((line) => line.trim())
      .map((line, index) => {
        const columns = line.split("\t").map((value) => value.trim());

        if (columns.length < 6) {
          throw new Error(
            `Linha ${index + 1}: são necessárias 6 colunas.`
          );
        }

        return {
          role: columns[0],
          company: columns[1],
          startDate: columns[2],
          endDate: columns[3],
          current: ["sim", "true", "1"].includes(columns[4].toLowerCase()),
          description: columns[5],
          order: Number(columns[6] || index + 1),
        };
      });
  }

  async function handleImport() {
    setMessage("");

    try {
      const rows = parseRows();

      if (!rows.length) {
        throw new Error("Cole pelo menos uma experiência.");
      }

      for (const [index, row] of rows.entries()) {
        if (!row.role || !row.company || !row.startDate || !row.description) {
          throw new Error(`Confira os campos obrigatórios da linha ${index + 1}.`);
        }

        if (!/^\d{4}-\d{2}-\d{2}$/.test(row.startDate)) {
          throw new Error(`Data inicial inválida na linha ${index + 1}. Use AAAA-MM-DD.`);
        }

        if (row.endDate && !/^\d{4}-\d{2}-\d{2}$/.test(row.endDate)) {
          throw new Error(`Data final inválida na linha ${index + 1}. Use AAAA-MM-DD.`);
        }
      }

      setLoading(true);

      const transaction = client.transaction();

      rows.forEach((row) => {
        transaction.create({
          _type: "experience",
          role: row.role,
          company: row.company,
          startDate: row.startDate,
          ...(row.endDate && !row.current ? { endDate: row.endDate } : {}),
          current: row.current,
          description: row.description,
          order: row.order,
        });
      });

      await transaction.commit();

      setMessage(`${rows.length} experiência(s) cadastrada(s) com sucesso!`);
      setContent("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível importar as experiências."
      );
    } finally {
      setLoading(false);
    }
  }

  let preview: ExperienceRow[] = [];
  let previewError = "";

  try {
    if (content.trim()) preview = parseRows();
  } catch (error) {
    previewError = error instanceof Error ? error.message : "Erro na prévia.";
  }

  return (
    <main style={{ padding: 32, maxWidth: 1050, margin: "0 auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>
        Importar experiências profissionais
      </h1>

      <p style={{ marginBottom: 24, lineHeight: 1.6 }}>
        Cole várias experiências abaixo. Cada linha representa um registro.
        Os campos devem ser separados por tabulação, como ao copiar células de
        uma planilha.
      </p>

      <div style={{ padding: 18, border: "1px solid #8885", borderRadius: 8, marginBottom: 20 }}>
        <strong>Ordem das colunas</strong>
        <p style={{ marginTop: 8, lineHeight: 1.8 }}>
          Cargo | Empresa | Data inicial | Data final | Atual? | Descrição | Ordem
        </p>
        <p style={{ fontSize: 13, opacity: 0.75 }}>
          Datas no formato AAAA-MM-DD. Para emprego atual, use SIM e deixe a
          data final vazia. A última coluna é opcional.
        </p>
      </div>

      <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Atendente 2    RD Saúde — Drogasil    2024-11-01        SIM    Atendimento e apoio à supervisão    1"
        rows={9}
        style={{
          width: "100%",
          padding: 14,
          borderRadius: 8,
          border: "1px solid #8888",
          background: "transparent",
          color: "inherit",
          fontFamily: "monospace",
          resize: "vertical",
        }}
      />

      <div style={{ marginTop: 16, marginBottom: 20 }}>
        <strong>Prévia: {preview.length} registro(s)</strong>
        {previewError && <p style={{ color: "#d97757" }}>{previewError}</p>}
        {preview.map((row, index) => (
          <div key={index} style={{ padding: 12, borderBottom: "1px solid #8884" }}>
            <strong>{row.role}</strong> — {row.company}
            <div style={{ fontSize: 13, opacity: 0.75 }}>
              {row.startDate} até {row.current ? "Atual" : row.endDate || "Não informado"}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleImport}
        disabled={loading || !content.trim() || !!previewError || !preview.length}
        style={{
          padding: "12px 22px",
          borderRadius: 8,
          border: 0,
          background: "#8050df",
          color: "white",
          fontWeight: 600,
          cursor: "pointer",
          opacity: loading || !content.trim() || !!previewError || !preview.length ? 0.5 : 1,
        }}
      >
        {loading ? "Importando..." : `Importar ${preview.length} experiência(s)`}
      </button>

      {message && (
        <p role="status" style={{ marginTop: 18, fontWeight: 600 }}>
          {message}
        </p>
      )}
    </main>
  );
}
