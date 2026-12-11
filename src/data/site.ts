// Dados centrais da NivelTI: altere aqui e o site inteiro acompanha.

export const site = {
  nome: 'NivelTI Soluções',
  slogan: 'Tecnologia que sustenta. Gestão que transforma.',
  descricao:
    'Suporte técnico, infraestrutura, monitoramento e GLPI para empresas em Fortaleza e Região Metropolitana.',
  regiao: 'Fortaleza e Região Metropolitana',
  cidade: 'Fortaleza',
  uf: 'CE',
  whatsapp: '5585996267173',
  whatsappExibicao: '(85) 9 9626-7173',
  email: 'niveltisolucoe@gmail.com',
  instagram: 'niveltitecnologia',
};

export const nav = [
  { href: '/', label: 'Início' },
  { href: '/servicos/', label: 'Serviços' },
  { href: '/cases/', label: 'Cases' },
  { href: '/sobre/', label: 'Sobre' },
  { href: '/contato/', label: 'Contato' },
];

/** Link do WhatsApp com mensagem pronta. */
export function whatsappLink(mensagem = 'Olá, NivelTI! Gostaria de solicitar atendimento para minha empresa.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
