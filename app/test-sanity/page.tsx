"use client";

import { useEffect, useState } from "react";
import { client } from "../../sanity/lib/client";

export default function TestSanityPage() {
  const [result, setResult] = useState("Consultando Sanity...");

  useEffect(() => {
    client
      .fetch('*[_type == "profile"][0]{name}')
      .then((data) => {
        setResult(data?.name ?? "Nenhum perfil encontrado.");
      })
      .catch((error) => {
        console.error(error);
        setResult("Erro ao consultar o Sanity. Veja o console.");
      });
  }, []);

  return (
    <main className="container-site py-20">
      <h1 className="mb-4 text-2xl font-bold">Teste de conexão Sanity</h1>
      <p className="text-lg text-[#c4a5ff]">{result}</p>
    </main>
  );
}
