export interface HeadResponse {
  status: number;
  headers: Record<string, string>;
}

export async function head(url: string): Promise<HeadResponse> {
  const response = await api.head(url);

  return {
    status: response.status,
    headers: response.headers as Record<string, string>,
  };
}

// Esse arquivo usa o termo HEAD(HTTP), ele não gera o arquivo em si.
// Mas sim verifica a existência dele e aguarda que o usuario confirme que deseja baixar o arquivo por exemplo.
// Assim, evitando downloads e uso de dados desnecessários. Porém só seria "funcional" se não fosse executado um GET posteriormente.
