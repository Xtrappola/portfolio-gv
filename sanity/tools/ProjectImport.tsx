"use client";

import { useState } from "react";
import { useClient } from "sanity";

type ProjectRow = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  date: string;
  featured: boolean;
  order: number;
};

const initialData = `Projeto — Moto Elétrica Voltz EVS	Mobilidade elétrica	Estudo, manutenção e melhorias na Voltz EVS, incluindo diagnóstico da bateria de 72V e 33,6Ah, substituição do BMS, adequação de conectores e acompanhamento do conjunto elétrico.	Eletrônica;Baterias;BMS;Mobilidade;Diagnóstico	-	-	-	SIM	1
Laboratório de Impressão 3D	Impressão 3D	Utilização e experimentação com as impressoras Bambu Lab A1 e Creality Ender 3 V3 KE, incluindo prototipagem, fabricação de peças, acessórios e testes com diferentes materiais.	Impressão 3D;Bambu Lab A1;Ender 3 V3 KE;PETG;PLA;Cura;OrcaSlicer	-	-	-	SIM	2
Sistema de Monitoramento Residencial	Monitoramento e segurança	Implantação e configuração de sistema de monitoramento residencial com câmeras TP-Link Tapo C500 e NVR iTech, incluindo gravação por movimento, acesso remoto e integração à rede local.	CFTV;Tapo C500;NVR iTech;Rede;Monitoramento	-	-	-	SIM	3`;

function createSlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function ProjectImport() {
  const client = useClient({ apiVersion: "2025-01-01" });

  const [content, setContent] = useState(initialData);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function parseRows(): ProjectRow[] {
    return content
      .split(/\r?\n/)
      .filter((line) => line.trim())
      .map((line, index) => {
        const columns = line
          .split("\t")
          .map((value) => (value.trim() === "-" ? "" : value.trim()));

        if (columns.length < 9) {
          throw new Error(`Linha ${index + 1}: são necessárias 9 colunas.`);
        }

        const featuredValue = columns[7].toLowerCase();

        if (
          !["sim", "não", "nao", "true", "false", "1", "0"].includes(
            featuredValue,
          )
        ) {
          throw new Error(`Linha ${index + 1}: destaque deve ser SIM ou NÃO.`);
        }

        return {
          title: columns[0],
          category: columns[1],
          description: columns[2],
          technologies: columns[3]
            ? columns[3]
                .split(";")
                .map((item) => item.trim())
                .filter(Boolean)
            : [],
          githubUrl: columns[4],
          demoUrl: columns[5],
          date: columns[6],
          featured: ["sim", "true", "1"].includes(featuredValue),
          order: Number(columns[8] || index + 1),
        };
      });
  }

  function validateRows(rows: ProjectRow[]) {
    for (const [index, row] of rows.entries()) {
      const line = index + 1;

      if (!row.title || !row.category || !row.description) {
        throw new Error(
          `Linha ${line}: nome, categoria e descrição são obrigatórios.`,
        );
      }

      if (!Number.isFinite(row.order)) {
        throw new Error(`Ordem inválida na linha ${line}.`);
      }

      for (const [label, value] of [
        ["GitHub", row.githubUrl],
        ["Demonstração", row.demoUrl],
      ]) {
        if (value) {
          try {
            const url = new URL(value);
            if (!["http:", "https:"].includes(url.protocol)) {
              throw new Error();
            }
          } catch {
            throw new Error(`Link de ${label} inválido na linha ${line}.`);
          }
        }
      }

      if (row.date) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(row.date)) {
          throw new Error(`Data inválida na linha ${line}. Use AAAA-MM-DD.`);
        }

        const parsed = new Date(`${row.date}T00:00:00`);

        if (
          Number.isNaN(parsed.getTime()) ||
          parsed.toISOString().slice(0, 10) !== row.date
        ) {
          throw new Error(`Data inexistente na linha ${line}.`);
        }
      }
    }
  }

  async function handleImport() {
    setMessage("");

    try {
      const rows = parseRows();

      if (!rows.length) {
        throw new Error("Cole pelo menos um projeto.");
      }

      validateRows(rows);
      setLoading(true);

      const transaction = client.transaction();

      rows.forEach((row) => {
        transaction.create({
          _type: "project",
          title: row.title,
          slug: {
            _type: "slug",
            current: createSlug(row.title),
          },
          category: row.category,
          description: row.description,
          technologies: row.technologies,
          ...(row.githubUrl ? { githubUrl: row.githubUrl } : {}),
          ...(row.demoUrl ? { demoUrl: row.demoUrl } : {}),
          ...(row.date ? { date: row.date } : {}),
          featured: row.featured,
          order: row.order,
        });
      });

      await transaction.commit();

      setMessage(`${rows.length} projeto(s) cadastrado(s) com sucesso!`);
      setContent("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Não foi possível importar os projetos.",
      );
    } finally {
      setLoading(false);
    }
  }

  let preview: ProjectRow[] = [];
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
        Importar projetos
      </h1>

      <p style={{ marginBottom: 24, lineHeight: 1.6 }}>
        Cole vários projetos abaixo. Cada linha representa um registro. Os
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
          Nome | Categoria | Descrição | Tecnologias | GitHub | Demonstração |
          Data | Destaque? | Ordem
        </p>

        <p style={{ fontSize: 13, opacity: 0.75, lineHeight: 1.6 }}>
          Separe as tecnologias por ponto e vírgula. Links e data são opcionais.
          Data no formato AAAA-MM-DD. Destaque: SIM ou NÃO. As imagens de capa
          serão adicionadas diretamente no Sanity.
        </p>
      </div>

      <textarea
        value={content}
        onChange={(event) => {
          setContent(event.target.value);
          setMessage("");
        }}
        placeholder="Nome do projeto    Categoria    Descrição    Tecnologia 1;Tecnologia 2"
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

        {preview.map((project, index) => (
          <div
            key={`${project.title}-${index}`}
            style={{
              padding: 14,
              borderBottom: "1px solid #8884",
              lineHeight: 1.6,
            }}
          >
            <strong>{project.title}</strong>

            <div style={{ fontSize: 14, opacity: 0.85 }}>
              {project.category}
            </div>

            <div style={{ fontSize: 13, opacity: 0.7 }}>
              {project.technologies.join(" · ")}
            </div>

            <div style={{ fontSize: 13, opacity: 0.7 }}>
              {project.featured ? "Projeto em destaque" : "Projeto normal"}
              {" · Ordem: "}
              {project.order}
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
        {loading ? "Importando..." : `Importar ${preview.length} projeto(s)`}
      </button>

      {message && (
        <p role="status" style={{ marginTop: 18, fontWeight: 600 }}>
          {message}
        </p>
      )}
    </main>
  );
}
