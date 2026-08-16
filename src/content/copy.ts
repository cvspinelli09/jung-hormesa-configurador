// Conteúdo institucional centralizado. Textos marcados como "provisório" devem ser revisados
// quando a identidade e o material institucional definitivo forem fornecidos — ver
// docs/02_escopo_mvp.md. Nenhum número (clientes, anos, países, projetos) foi incluído porque
// nenhum foi fornecido — ver CLAUDE.md, "Obrigação de não inventar informações técnicas".

export const brandName = 'Jung-Hormesa';

export const home = {
  titulo: 'Encontre a solução ideal para seu processo industrial',
  subtitulo:
    'Responda algumas perguntas e conheça as tecnologias Jung-Hormesa mais relacionadas à sua necessidade.',
  cta: 'Encontrar soluções',
  textoExplicativo:
    'O configurador apresenta famílias de tecnologias relacionadas às informações fornecidas. ' +
    'A configuração final dependerá de uma avaliação das condições específicas do processo.',
};

export const resultado = {
  avisoPreliminar:
    'As sugestões apresentadas são preliminares. A configuração final depende da análise das ' +
    'condições específicas do processo, da matéria-prima, da capacidade e da infraestrutura ' +
    'disponível.',
};

export const contato = {
  textoConsentimento:
    'Autorizo a Jung-Hormesa a utilizar os dados fornecidos para entrar em contato sobre esta solicitação.',
  confirmacaoDemonstrativa:
    'Formulário demonstrativo concluído. O envio real será habilitado em uma próxima etapa.',
};

export const comoFunciona = {
  titulo: 'Como funciona o configurador',
  passos: [
    {
      titulo: '1. Responda ao diagnóstico',
      descricao: 'Seis perguntas curtas sobre sua necessidade, metal, matéria-prima, processo, capacidade aproximada e principal objetivo.',
    },
    {
      titulo: '2. Veja o resultado',
      descricao: 'Uma família de solução principal e até três complementares, com os motivos da correspondência.',
    },
    {
      titulo: '3. Conheça as famílias de solução',
      descricao: 'Explore o fluxo preliminar, os módulos relacionados e os benefícios de cada família.',
    },
    {
      titulo: '4. Fale com a equipe, se quiser',
      descricao: 'O contato é opcional e só aparece depois que o resultado já está visível.',
    },
  ],
};

export const sobre = {
  titulo: 'Sobre a Jung-Hormesa',
  corpo: [
    'A Jung-Hormesa desenvolve soluções em fornos e equipamentos para fundição de metais ' +
      'ferrosos e não ferrosos.',
    'Este conteúdo institucional é provisório. Números, anos de atuação e outros dados ' +
      'institucionais serão adicionados quando fornecidos pela empresa — nenhum valor foi ' +
      'estimado ou inventado nesta versão.',
  ],
};

export const politicaPrivacidade = {
  titulo: 'Política de Privacidade',
  aviso:
    'Este é um texto provisório, sujeito a revisão jurídica antes da publicação oficial do produto.',
  corpo: [
    'O configurador Jung-Hormesa coleta, nesta fase, apenas as respostas do diagnóstico ' +
      '(mantidas em memória durante a navegação, sem persistência permanente) e, opcionalmente, ' +
      'os dados informados no formulário de contato.',
    'Nesta fase, o formulário de contato é demonstrativo: nenhum dado é efetivamente enviado, ' +
      'armazenado ou transmitido a terceiros.',
    'Quando o envio real de formulário for habilitado, esta política será atualizada para ' +
      'descrever finalidade, base legal, prazo de retenção e direitos do titular, em ' +
      'conformidade com a legislação aplicável.',
  ],
};

export const naoEncontrado = {
  titulo: 'Página não encontrada',
  descricao: 'O endereço acessado não existe ou foi movido.',
  cta: 'Voltar para a página inicial',
};

export const resultadoVazio = {
  titulo: 'Nenhum diagnóstico em andamento',
  descricao: 'Inicie o diagnóstico para ver soluções relacionadas à sua necessidade.',
  cta: 'Iniciar diagnóstico',
};
