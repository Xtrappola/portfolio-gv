"use client";

import { useState } from "react";
import { useClient } from "sanity";

type EducationRow = {
  course: string;
  institution: string;
  category: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
  order: number;
};

const categoryLabels: Record<string, string> = {
  technical: "Curso técnico",
  professional: "Qualificação profissional",
  certification: "Certificação",
  apprenticeship: "Programa de aprendizagem",
  degree: "Graduação",
  other: "Outros",
};

const initialData = `Operador de Suporte Técnico em TI	SENAI	professional		2021-02-01	2021-12-31		1
Técnico em Eletroeletrônica	SENAI	technical		2018-02-01	2019-12-31		2
Desenvolvimento de Sistemas	ETEC Joaquim Ferreira do Amaral	technical		2021-02-01	2022-08-31		3
Programa Jovem Aprendiz		apprenticeship	Raízen	2018-02-01	2019-11-30		4
Programa Jovem Aprendiz		apprenticeship	Centralplast	2021-02-01	2021-12-31		5`;

export default function EducationImport() {
  const client = useClient({ apiVersion: "2025-01-01" });

  const [content, setContent] = useState(initialData);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function parseRows(): EducationRow[] {
    return content
      .split(/\r?\n/)
      .filter((line) => line.trim())
      .map((line, index) => {
        const columns = line.split("\t").map((value) => value.trim());

        if (columns.length < 8) {
          throw new Error(`Linha ${index + 1}: são necessárias 8 colunas.`);
        }

        return {
          course: columns[0],
          institution: columns[1],
          category: columns[2],
          company: columns[3],
          startDate: columns[4],
          endDate: columns[5],
          description: columns[6],
          order: Number(columns[7] || index + 1),
        };
      });
  }

  function validateRows(rows: EducationRow[]) {
    for (const [index, row] of rows.entries()) {
      const line = index + 1;

      if (!row.course || !row.startDate || !row.endDate) {
        throw new Error(
          `Linha ${line}: curso, data inicial e data final são obrigatórios.`,
        );
      }

      if (!/^\d{4}-\d{2}-\d{2}$/.test(row.startDate)) {
        throw new Error(
          `Data inicial inválida na linha ${line}. Use AAAA-MM-DD.`,
        );
      }

      if (!/^\d{4}-\d{2}-\d{2}$/.test(row.endDate)) {
        throw new Error(
          `Data final inválida na linha ${line}. Use AAAA-MM-DD.`,
        );
      }

      const start = new Date(`${row.startDate}T00:00:00`);
      const end = new Date(`${row.endDate}T00:00:00`);

      if (
        Number.isNaN(start.getTime()) ||
        Number.isNaN(end.getTime()) ||
        start.toISOString().slice(0, 10) !== row.startDate ||
        end.toISOString().slice(0, 10) !== row.endDate
      ) {
        throw new Error(`Data inexistente ou inválida na linha ${line}.`);
      }

      if (end < start) {
        throw new Error(
          `A conclusão não pode ser anterior ao início na linha ${line}.`,
        );
      }

      if (!categoryLabels[row.category]) {
        throw new Error(`Tipo de formação inválido na linha ${line}.`);
      }

      if (row.category === "apprenticeship" && !row.company) {
        throw new Error(
          `Informe a empresa do programa de aprendizagem na linha ${line}.`,
        );
      }
    }
  }

  async function handleImport() {
    setMessage("");

    try {
      const rows = parseRows();

      if (!rows.length) {
        throw new Error("Cole pelo menos uma formação.");
      }

      validateRows(rows);

      setLoading(true);

      const transaction = client.transaction();

      rows.forEach((row) => {
        transaction.create({
          _type: "education",
          course: row.course,
          ...(row.institution ? { institution: row.institution } : {}),
          category: row.category,
          ...(row.company ? { company: row.company } : {}),
          startDate: row.startDate,
          endDate: row.endDate,
          current: false,
          status: "completed",
          ...(row.description ? { description: row.description } : {}),
          order: row.order,
        });
      });

      await transaction.commit();

      setMessage(`${rows.length} formação(ões) cadastrada(s) com sucesso!`);
      setContent("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível importar as formações.",
      );
    } finally {
      setLoading(false);
    }
  }

  let preview: EducationRow[] = [];
  let previewError = "";

  try {
    if (content.trim()) {
      preview = parseRows();
      validateRows(preview);
    }
  } catch (error) {
    previewError = error instanceof Error ? error.message : "Erro na prévia.";
  }

  const canImport =
    !loading && !!content.trim() && !previewError && preview.length > 0;

  return (
    <main style={{ padding: 32, maxWidth: 1050, margin: "0 auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>
        Importar formações acadêmicas e profissionais
      </h1>

      <p style={{ marginBottom: 24, lineHeight: 1.6 }}>
        Cole várias formações abaixo. Cada linha representa um registro. Os
        campos devem ser separados por tabulação, como ao copiar células de uma
        planilha.
      </p>

      <div
        style={{
          padding: 18,
          border: "1px solid #8885",
          borderRadius: 8,
          marginBottom: 20,
        }}
      >
        <strong>Ordem das colunas</strong>

        <p style={{ marginTop: 8, lineHeight: 1.8 }}>
          Curso | Instituição | Tipo | Empresa | Data inicial | Data final |
          Descrição | Ordem
        </p>

        <p style={{ fontSize: 13, opacity: 0.75, lineHeight: 1.6 }}>
          Datas no formato AAAA-MM-DD. Para campos não utilizados, mantenha a
          coluna vazia. Todos os registros serão cadastrados como concluídos.
        </p>
      </div>

      <textarea
        value={content}
        onChange={(event) => {
          setContent(event.target.value);
          setMessage("");
        }}
        placeholder="Nome do curso    Instituição    technical    Empresa    2021-02-01    2021-12-31        1"
        rows={10}
        style={{
          width: "100%",
          padding: 14,
          borderRadius: 8,
          border: "1px solid #8888",
          background: "transparent",
          color: "inherit",
          fontFamily: "monospace",
          fontSize: 13,
          resize: "vertical",
          lineHeight: 1.7,
        }}
      />

      <div style={{ marginTop: 20, marginBottom: 24 }}>
        <strong>Prévia: {preview.length} registro(s)</strong>

        {previewError && (
          <p style={{ color: "#d97757", marginTop: 10 }}>{previewError}</p>
        )}

        {preview.map((row, index) => (
          <div
            key={index}
            style={{
              padding: 14,
              borderBottom: "1px solid #8884",
              lineHeight: 1.6,
            }}
          >
            <strong>{row.course}</strong>

            <div style={{ fontSize: 14, opacity: 0.85 }}>
              {row.institution || "Instituição não informada"}
              {row.company ? ` · ${row.company}` : ""}
            </div>

            <div style={{ fontSize: 13, opacity: 0.7 }}>
              {categoryLabels[row.category]} · {row.startDate} até {row.endDate}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleImport}
        disabled={!canImport}
        style={{
          padding: "12px 22px",
          borderRadius: 8,
          border: 0,
          background: "#8050df",
          color: "white",
          fontWeight: 600,
          cursor: canImport ? "pointer" : "not-allowed",
          opacity: canImport ? 1 : 0.5,
        }}
      >
        {loading ? "Importando..." : `Importar ${preview.length} formação(ões)`}
      </button>

      {message && (
        <p role="status" style={{ marginTop: 18, fontWeight: 600 }}>
          {message}
        </p>
      )}
    </main>
  );
}
