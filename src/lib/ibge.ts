interface IbgeMunicipio {
  nome: string;
}

export async function fetchCitiesByState(uf: string): Promise<string[]> {
  const response = await fetch(
    `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios`
  );
  if (!response.ok) return [];
  const municipios: IbgeMunicipio[] = await response.json();
  return municipios.map((municipio) => municipio.nome);
}

interface ViaCepResponse {
  erro?: boolean;
  bairro: string;
  localidade: string;
  logradouro: string;
  uf: string;
  complemento: string;
}

export async function fetchAddressByZip(
  zip: string
): Promise<ViaCepResponse | null> {
  const response = await fetch(`https://viacep.com.br/ws/${zip}/json/`);
  if (!response.ok) return null;
  const data: ViaCepResponse = await response.json();
  if (data.erro) return null;
  return data;
}
