// Informações institucionais da empresa VG Projetos (Multilíngue: pt-BR, pt-PT, en)
export const companyDataByLang = {
  'pt-BR': {
    name: 'VG Projetos',
    tagline: 'Modelagem 3D & Detalhamento Técnico de Alta Precisão',
    aboutDescription:
      'Somos um escritório especializado em transformar ideias e demandas industriais em projetos 3D confiáveis e detalhamentos técnicos de máxima exatidão. Atuamos em todo o Brasil e prestamos serviços de maneira remota para Portugal, EUA, Canadá e diversos outros países.',
    email: 'vgprojetos10@gmail.com',
    phone: '+55 (16) 98877-9241',
    location: 'Todo o Brasil • Remoto: Portugal, EUA, Canadá e exterior',
    locationSub: 'Sede em São Carlos/SP — Atendimento nacional e internacional 100% remoto',
    workingHours: 'Disponível — Atendimento Nacional e Internacional',
    stats: [
      { value: '100%', label: 'ABNT / ISO / ASME' },
      { value: '100%', label: 'Precisão Dimensional' },
      { value: '100%', label: 'Confiabilidade' }
    ]
  },
  'pt-PT': {
    name: 'VG Projetos',
    tagline: 'Modelação 3D & Desenho Técnico de Alta Precisão',
    aboutDescription:
      'Somos um gabinete especializado em transformar ideias e exigências industriais em projetos 3D fiáveis e desenhos técnicos de máxima exatidão. Atuamos em todo o Brasil e prestamos serviços de forma remota para Portugal, EUA, Canadá e outros países.',
    email: 'vgprojetos10@gmail.com',
    phone: '+55 (16) 98877-9241',
    location: 'Todo o Brasil • Remoto: Portugal, EUA, Canadá e mais',
    locationSub: 'Sede em São Carlos/SP (Brasil) — Prestação de serviços 100% remota internacional',
    workingHours: 'Disponível — Atendimento Remoto Internacional',
    stats: [
      { value: '100%', label: 'ISO / EN / ABNT' },
      { value: '100%', label: 'Precisão Dimensional' },
      { value: '100%', label: 'Fiabilidade' }
    ]
  },
  en: {
    name: 'VG Projetos',
    tagline: 'High-Precision 3D Modeling & Technical Detailing',
    aboutDescription:
      'We are an engineering studio specialized in transforming ideas and industrial demands into reliable 3D models and high-precision technical drawings. We operate across all of Brazil and provide remote engineering services to Portugal, the USA, Canada, and worldwide.',
    email: 'vgprojetos10@gmail.com',
    phone: '+55 (16) 98877-9241',
    location: 'All of Brazil • Remote: Portugal, USA, Canada & Worldwide',
    locationSub: 'Based in São Carlos/SP, Brazil — 100% remote national & international coverage',
    workingHours: 'Available — Global Remote Engineering Services',
    stats: [
      { value: '100%', label: 'ISO / ASME / ABNT' },
      { value: '100%', label: 'Dimensional Precision' },
      { value: '100%', label: 'Reliability' }
    ]
  }
};

export const companyData = companyDataByLang['pt-BR'];

export function getCompanyData(lang = 'pt-BR') {
  return companyDataByLang[lang] || companyDataByLang['pt-BR'];
}
