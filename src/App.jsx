import { useState, useEffect } from 'react';

export default function App() {
  const [estados, setEstados] = useState([]);
  const [busca, setBusca] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    const url = 'https://servicodados.ibge.gov.br/api/v1/localidades/estados';

    async function buscarEstados() {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Erro HTTP: ${response.status}`);
        }

        const dados = await response.json();
        setEstados(dados);
      } catch (err) {
        console.error('Falha ao buscar estados:', err);
        setErro('Não foi possível carregar a lista de estados.');
      } finally {
        setCarregando(false);
      }
    }

    buscarEstados();
  }, []);

  const estadosFiltrados = estados.filter(
    (estado) =>
      estado.nome.toLowerCase().includes(busca.toLowerCase()) ||
      estado.sigla.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <main style={{ maxWidth: '700px', margin: '2rem auto', fontFamily: 'sans-serif', padding: '0 1rem' }}>
      <h1>Estados Brasileiros - API IBGE</h1>

      <input
        type="text"
        placeholder="Filtrar por nome ou sigla (ex: Minas Gerais, MG)..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{
          width: '100%',
          padding: '0.6rem',
          marginBottom: '1.5rem',
          fontSize: '1rem',
          boxSizing: 'border-box',
        }}
      />

      {carregando && <p>Carregando estados...</p>}
      {erro && <p style={{ color: 'red' }}>{erro}</p>}

      {!carregando && !erro && (
        <>
          <p>
            Exibindo <strong>{estadosFiltrados.length}</strong> de {estados.length} estados
          </p>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #ccc' }}>
                <th style={{ padding: '0.5rem' }}>Sigla</th>
                <th style={{ padding: '0.5rem' }}>Estado</th>
                <th style={{ padding: '0.5rem' }}>Região</th>
              </tr>
            </thead>
            <tbody>
              {estadosFiltrados.map((estado) => (
                <tr key={estado.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '0.5rem' }}><strong>{estado.sigla}</strong></td>
                  <td style={{ padding: '0.5rem' }}>{estado.nome}</td>
                  <td style={{ padding: '0.5rem' }}>{estado.regiao.nome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </main>
  );
}