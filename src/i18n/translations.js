export const SUPPORTED_LANGUAGES = [
  { code: 'pt-BR', shortLabel: 'PT-BR', name: 'Português (Brasil)' },
  { code: 'pt-PT', shortLabel: 'PT-PT', name: 'Português (Portugal)' },
  { code: 'en', shortLabel: 'EN', name: 'English' }
];

export const translations = {
  'pt-BR': {
    meta: {
      title: 'VG Projetos | Modelagem 3D & Detalhamento Técnico',
      description:
        'Especialistas em Modelagem 3D, Detalhamento Técnico 2D, Projetos CAD e Engenharia de Precisão. Atendimento em todo o Brasil e remoto para Portugal, EUA, Canadá e exterior.'
    },
    navbar: {
      homeTitle: 'VG Projetos - Página Inicial',
      nav: {
        inicio: 'INÍCIO',
        servicos: 'SERVIÇOS',
        contato: 'CONTATOS'
      },
      ctaDesktop: 'Orçamento',
      ctaMobile: 'Faça seu Orçamento',
      openMenuAria: 'Abrir Menu',
      langAria: 'Selecionar idioma'
    },
    home: {
      heroTitle: 'Modelagem 3D e Detalhamento Técnico para Projetos',
      heroDescription:
        'Transformamos ideias em soluções reais! Atuação em todo o Brasil e serviços remotos para Portugal, EUA, Canadá e exterior.',
      ctaPrimary: 'Faça seu Orçamento',
      ctaSecondary: 'Saiba Mais',
      specialtiesTitle: 'Especialidades Técnicas',
      viewAllServices: 'Ver Todos os Serviços',
      ctaBoxTitle: 'Precisa de um projeto executivo com rigor dimensional?',
      ctaBoxDesc:
        'Envie suas especificações técnicas e receba uma proposta detalhada — atendimento em todo o Brasil e projetos remotos internacionais.',
      ctaBoxBtn: 'Solicitar Proposta Agora'
    },
    serviceCard: {
      viewExample: 'Ver Exemplo',
      viewExampleTitlePrefix: 'Ver estudo de caso e exemplo prático de'
    },
    services: {
      heroTitle: 'Nossos Serviços Especializados',
      pillars: [
        {
          title: 'Modelagem Paramétrica',
          desc: 'Modelos 3D precisos e estruturados para edição rápida.'
        },
        {
          title: 'Rigor Normativo',
          desc: 'Desenhos 2D e tolerâncias conforme normas ABNT / ISO / ASME.'
        },
        {
          title: 'Zero Retrabalho',
          desc: 'Compatibilização prévia para montagem sem falhas.'
        }
      ],
      catalogBadge: 'Catálogo Completo',
      catalogTitle: 'Soluções Técnicas Sob Demanda',
      gridHint:
        'Passe o mouse sobre os cards para visualizar detalhes do serviço ou clique em "Ver Exemplo" para ir ao caso prático.'
    },
    carousel: {
      logoAlt: 'Logo Cliente',
      title: 'Empresas & Clientes Atendidos',
      subtitle:
        'Veja os projetos, metodologia técnica aplicada e resultados entregues para cada cliente.',
      itemTitlePrefix: 'Ver projetos executados para',
      footerNote:
        'Clique no logo de qualquer cliente para ver os detalhes técnicos, fotos Antes/Depois e resultados obtidos.'
    },
    projects: {
      heroTitle: 'Projetos Realizados & Metodologia Técnica',
      heroLeadPart1:
        'Conheça os desafios reais enfrentados por nossos clientes e como a metodologia estruturada da ',
      heroLeadPart2:
        ' (Problema → Solução Técnica → Resultado) garante precisão geométrica, conformidade normativa e zero retrabalho.',
      filterLabel: 'Filtrar por Cliente:',
      filterAll: 'Todos',
      servicePrefix: 'Serviço:',
      desktopSteps: {
        problem: '01. O Problema',
        solution: '02. Solução Técnica',
        result: '03. O Resultado'
      },
      mobileSteps: {
        problem: '01. Problema',
        problemSub: 'Cenário Encontrado',
        solution: '02. Solução Técnica',
        solutionSub: 'Metodologia & Execução',
        result: '03. Resultado',
        resultSub: 'Ganhos Obtidos'
      },
      toggleHide: 'Ocultar',
      toggleShow: 'Ver detalhes',
      visualEvidenceTitle: 'Evidência Visual - (Antes e Depois)',
      mobileSwitchNote: 'Clique na setinha para alternar',
      tagBefore: 'ANTES',
      tagAfter: 'DEPOIS',
      svgErrorText: 'INTERFERÊNCIA / ERRO',
      svgApprovedText: 'MODELO APROVADO ISO',
      placeholderLabel: 'Espaço para Imagem / Print 3D',
      placeholderDims: '(Substituir com arquivo de imagem)',
      prevImageAria: 'Imagem Anterior',
      nextImageAria: 'Próxima Imagem',
      fallbackBeforeTitle: 'Situação Prévia',
      fallbackAfterTitle: 'Solução Executada',
      hintToAfter: 'Clique na setinha para ver DEPOIS →',
      hintToBefore: '← Clique na setinha para ver ANTES',
      ctaTitle: 'Quer implementar essa mesma precisão no seu projeto?',
      ctaDesc:
        'Envie sua demanda técnica ou peça com necessidade de modelagem/detalhamento. Atendemos todo o Brasil e clientes no exterior.',
      ctaExploreBtn: 'Explorar Todos os Serviços',
      ctaQuoteBtn: 'Solicitar Orçamento Agora'
    },
    contact: {
      heroTitle: 'Solicite seu Orçamento Técnico',
      heroSubtitle:
        'Preencha os dados do seu projeto ou entre em contato direto pelos nossos canais corporativos. Atuamos em todo o Brasil e de forma remota para Portugal, EUA, Canadá e outros países, com retorno em até 24h.',
      scrollAria: 'Rolar para formulário de contato',
      emailTitle: 'E-mail Comercial',
      emailSub: 'Envio de arquivos e memoriais',
      phoneTitle: 'Telefone & WhatsApp',
      coverageTitle: 'Área de Atuação & Atendimento',
      workflowTitle: 'Como Funciona o Orçamento',
      workflowSteps: [
        {
          strong: '1. Envio da Demanda:',
          text: 'Você nos detalha sua necessidade, formatos desejados e prazos.'
        },
        {
          strong: '2. Avaliação de Viabilidade:',
          text: 'Analisamos a complexidade geométrica e normas aplicáveis (ABNT / ISO / ASME).'
        },
        {
          strong: '3. Proposta & Início:',
          text: 'Apresentamos cronograma claro e orçamento sem surpresas.'
        }
      ]
    },
    contactForm: {
      serviceOptions: [
        'Modelagem 3D Paramétrica',
        'Detalhamento Técnico 2D (Fabricação)',
        'Projetos Estruturais & Caldeiraria',
        'Renderização Fotorrealista',
        'Engenharia Reversa',
        'Detalhamento para Usinagem CNC / Laser',
        'Conversão & Compatibilização CAD',
        'Outro / Projeto Especial'
      ],
      successTitle: 'Solicitação Enviada com Sucesso!',
      successTextPart1: 'Seu pedido de orçamento foi encaminhado diretamente para ',
      successTextPart2: '. Nossa equipe técnica entrará em contato em breve.',
      whatsappSpeedBtn: 'Agilizar pelo WhatsApp',
      sendAnotherBtn: 'Enviar Outra Mensagem',
      errorConfigMsg:
        'Configurações de e-mail incompletas. Verifique o arquivo .env ou as variáveis de ambiente.',
      errorGenericMsg:
        'Não foi possível enviar o formulário automaticamente no momento. Você pode entrar em contato direto pelo WhatsApp ou tentar novamente.',
      sendWhatsappNowBtn: 'Enviar via WhatsApp Agora',
      nameLabel: 'Nome Completo / Empresa *',
      namePlaceholder: 'Ex: João Silva ou Metalúrgica ABC',
      emailLabel: 'E-mail Corporativo *',
      emailPlaceholder: 'seu.email@empresa.com',
      phoneLabel: 'Telefone / WhatsApp *',
      phonePlaceholder: '+55 (16) 99123-0101',
      serviceLabel: 'Tipo de Serviço de Interesse',
      detailsLabel: 'Descrição do Projeto & Prazos *',
      detailsPlaceholder:
        'Descreva brevemente sua necessidade, quantidade de peças, formatos necessários (STEP, DWG, SLDPRT), país/região ou prazos...',
      submittingBtn: 'Enviando Proposta...',
      submitBtn: 'Enviar Solicitação de Orçamento',
      waGreeting: 'Olá VG Projetos!',
      waIntro: 'Gostaria de solicitar um orçamento:',
      waService: 'Serviço',
      waName: 'Nome',
      waEmail: 'E-mail',
      waPhone: 'Telefone',
      waDetails: 'Detalhes',
      waToDiscuss: 'A combinar'
    },
    whatsapp: {
      defaultMessage:
        'Olá! Gostaria de solicitar um orçamento para meu projeto com a VG Projetos.',
      ariaLabel: 'Fale conosco no WhatsApp (+55 16 98877-9241)',
      buttonLabel: 'WhatsApp'
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      tagline: 'Engenharia, Modelagem 3D & Detalhamento • Brasil & Exterior'
    }
  },

  'pt-PT': {
    meta: {
      title: 'VG Projetos | Modelação 3D & Desenho Técnico',
      description:
        'Especialistas em Modelação 3D, Desenho Técnico 2D, Projetos CAD e Engenharia de Precisão. Atendimento remoto para Portugal, todo o Brasil, EUA, Canadá e internacional.'
    },
    navbar: {
      homeTitle: 'VG Projetos - Página Inicial',
      nav: {
        inicio: 'INÍCIO',
        servicos: 'SERVIÇOS',
        contato: 'CONTACTOS'
      },
      ctaDesktop: 'Orçamento',
      ctaMobile: 'Pedir Orçamento',
      openMenuAria: 'Abrir Menu',
      langAria: 'Selecionar idioma'
    },
    home: {
      heroTitle: 'Modelação 3D e Desenho Técnico para Projetos',
      heroDescription:
        'Transformamos ideias em soluções reais! Atuação em todo o Brasil e serviços remotos para Portugal, EUA, Canadá e internacional.',
      ctaPrimary: 'Pedir Orçamento',
      ctaSecondary: 'Saber Mais',
      specialtiesTitle: 'Especialidades Técnicas',
      viewAllServices: 'Ver Todos os Serviços',
      ctaBoxTitle: 'Precisa de um projeto de execução com rigor dimensional?',
      ctaBoxDesc:
        'Envie as suas especificações técnicas e receba uma proposta detalhada — atendimento remoto para Portugal, Brasil, EUA, Canadá e outros países.',
      ctaBoxBtn: 'Solicitar Proposta Agora'
    },
    serviceCard: {
      viewExample: 'Ver Exemplo',
      viewExampleTitlePrefix: 'Ver caso de estudo e exemplo prático de'
    },
    services: {
      heroTitle: 'Os Nossos Serviços Especializados',
      pillars: [
        {
          title: 'Modelação Paramétrica',
          desc: 'Modelos 3D precisos e estruturados para edição rápida.'
        },
        {
          title: 'Rigor Normativo',
          desc: 'Desenhos 2D e tolerâncias conforme normas ISO / EN / ABNT.'
        },
        {
          title: 'Zero Retrabalho',
          desc: 'Compatibilização prévia para fabrico e montagem sem falhas.'
        }
      ],
      catalogBadge: 'Catálogo Completo',
      catalogTitle: 'Soluções Técnicas à Medida',
      gridHint:
        'Passe o rato sobre os cartões para visualizar detalhes do serviço ou clique em "Ver Exemplo" para aceder ao caso prático.'
    },
    carousel: {
      logoAlt: 'Logótipo Cliente',
      title: 'Empresas & Clientes Atendidos',
      subtitle:
        'Veja os projetos, a metodologia técnica aplicada e os resultados entregues a cada cliente.',
      itemTitlePrefix: 'Ver projetos executados para',
      footerNote:
        'Clique no logótipo de qualquer cliente para ver os detalhes técnicos, imagens Antes/Depois e resultados obtidos.'
    },
    projects: {
      heroTitle: 'Projetos Realizados & Metodologia Técnica',
      heroLeadPart1:
        'Conheça os desafios reais enfrentados pelos nossos clientes e como a metodologia estruturada da ',
      heroLeadPart2:
        ' (Problema → Solução Técnica → Resultado) garante precisão geométrica, conformidade normativa e zero retrabalho.',
      filterLabel: 'Filtrar por Cliente:',
      filterAll: 'Todos',
      servicePrefix: 'Serviço:',
      desktopSteps: {
        problem: '01. O Problema',
        solution: '02. Solução Técnica',
        result: '03. O Resultado'
      },
      mobileSteps: {
        problem: '01. Problema',
        problemSub: 'Cenário Encontrado',
        solution: '02. Solução Técnica',
        solutionSub: 'Metodologia & Execução',
        result: '03. Resultado',
        resultSub: 'Ganhos Obtidos'
      },
      toggleHide: 'Ocultar',
      toggleShow: 'Ver detalhes',
      visualEvidenceTitle: 'Evidência Visual - (Antes e Depois)',
      mobileSwitchNote: 'Clique na seta para alternar',
      tagBefore: 'ANTES',
      tagAfter: 'DEPOIS',
      svgErrorText: 'INTERFERÊNCIA / ERRO',
      svgApprovedText: 'MODELO APROVADO ISO',
      placeholderLabel: 'Espaço para Imagem / Captura 3D',
      placeholderDims: '(Substituir por ficheiro de imagem)',
      prevImageAria: 'Imagem Anterior',
      nextImageAria: 'Próxima Imagem',
      fallbackBeforeTitle: 'Situação Prévia',
      fallbackAfterTitle: 'Solução Executada',
      hintToAfter: 'Clique na seta para ver DEPOIS →',
      hintToBefore: '← Clique na seta para ver ANTES',
      ctaTitle: 'Quer implementar esta mesma precisão no seu projeto?',
      ctaDesc:
        'Envie o seu pedido técnico ou componente com necessidade de modelação/desenho técnico. Prestamos serviços remotos para Portugal, Brasil e internacional.',
      ctaExploreBtn: 'Explorar Todos os Serviços',
      ctaQuoteBtn: 'Solicitar Orçamento Agora'
    },
    contact: {
      heroTitle: 'Solicite o seu Orçamento Técnico',
      heroSubtitle:
        'Preencha os dados do seu projeto ou entre em contacto direto através dos nossos canais corporativos. Atuamos em todo o Brasil e prestamos serviços remotos para Portugal, EUA, Canadá e outros países, com resposta até 24h.',
      scrollAria: 'Descer para o formulário de contacto',
      emailTitle: 'E-mail Comercial',
      emailSub: 'Envio de ficheiros CAD e memórias descritivas',
      phoneTitle: 'Telefone & WhatsApp',
      coverageTitle: 'Área de Atuação & Atendimento',
      workflowTitle: 'Como Funciona o Orçamento',
      workflowSteps: [
        {
          strong: '1. Envio do Pedido:',
          text: 'Detalhe a sua necessidade técnica, formatos pretendidos e prazos.'
        },
        {
          strong: '2. Avaliação de Viabilidade:',
          text: 'Analisamos a complexidade geométrica e as normas aplicáveis (ISO / EN / ASME / ABNT).'
        },
        {
          strong: '3. Proposta & Início:',
          text: 'Apresentamos um planeamento claro e orçamento transparente sem surpresas.'
        }
      ]
    },
    contactForm: {
      serviceOptions: [
        'Modelação 3D Paramétrica',
        'Desenho e Detalhamento Técnico 2D (Fabrico)',
        'Projetos Estruturais & Serralharia',
        'Renderização Fotorrealista',
        'Engenharia Inversa',
        'Detalhamento para Maquinação CNC / Laser',
        'Conversão & Compatibilização CAD',
        'Outro / Projeto Especial'
      ],
      successTitle: 'Pedido Enviado com Sucesso!',
      successTextPart1: 'O seu pedido de orçamento foi encaminhado diretamente para ',
      successTextPart2: '. A nossa equipa técnica entrará em contacto brevemente.',
      whatsappSpeedBtn: 'Agilizar pelo WhatsApp',
      sendAnotherBtn: 'Enviar Outra Mensagem',
      errorConfigMsg:
        'Configurações de e-mail incompletas. Verifique o ficheiro .env ou as variáveis de ambiente.',
      errorGenericMsg:
        'Não foi possível enviar o formulário automaticamente neste momento. Pode entrar em contacto direto pelo WhatsApp ou tentar novamente.',
      sendWhatsappNowBtn: 'Enviar via WhatsApp Agora',
      nameLabel: 'Nome Completo / Empresa *',
      namePlaceholder: 'Ex: João Silva ou Metalomecânica ABC',
      emailLabel: 'E-mail Corporativo *',
      emailPlaceholder: 'seu.email@empresa.pt',
      phoneLabel: 'Telemóvel / Telefone / WhatsApp *',
      phonePlaceholder: '+351 912 345 678',
      serviceLabel: 'Tipo de Serviço Pretendido',
      detailsLabel: 'Descrição do Projeto & Prazos *',
      detailsPlaceholder:
        'Descreva brevemente a sua necessidade, quantidade de peças, formatos pretendidos (STEP, DWG, SLDPRT), país ou prazos...',
      submittingBtn: 'A Enviar Proposta...',
      submitBtn: 'Enviar Pedido de Orçamento',
      waGreeting: 'Olá VG Projetos!',
      waIntro: 'Gostaria de solicitar um orçamento:',
      waService: 'Serviço',
      waName: 'Nome',
      waEmail: 'E-mail',
      waPhone: 'Contacto',
      waDetails: 'Detalhes',
      waToDiscuss: 'A combinar'
    },
    whatsapp: {
      defaultMessage:
        'Olá! Gostaria de solicitar um orçamento para o meu projeto com a VG Projetos.',
      ariaLabel: 'Fale connosco no WhatsApp (+55 16 98877-9241)',
      buttonLabel: 'WhatsApp'
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      tagline: 'Engenharia, Modelação 3D & Desenho Técnico • Brasil, Portugal & Internacional'
    }
  },

  en: {
    meta: {
      title: 'VG Projetos | 3D Modeling & Technical Detailing',
      description:
        'Specialists in Parametric 3D Modeling, 2D Technical Drawings, CAD Engineering, and Precision Detailing. Nationwide service in Brazil & remote engineering for Portugal, USA, Canada, and worldwide.'
    },
    navbar: {
      homeTitle: 'VG Projetos - Home',
      nav: {
        inicio: 'HOME',
        servicos: 'SERVICES',
        contato: 'CONTACT'
      },
      ctaDesktop: 'Get a Quote',
      ctaMobile: 'Request a Quote',
      openMenuAria: 'Open Menu',
      langAria: 'Select language'
    },
    home: {
      heroTitle: '3D Modeling & Technical Detailing for Engineering Projects',
      heroDescription:
        'Transforming ideas into real solutions! Nationwide coverage across Brazil and remote engineering services for Portugal, USA, Canada & worldwide.',
      ctaPrimary: 'Request a Quote',
      ctaSecondary: 'Learn More',
      specialtiesTitle: 'Technical Specialties',
      viewAllServices: 'View All Services',
      ctaBoxTitle: 'Need an executive engineering project with dimensional precision?',
      ctaBoxDesc:
        'Send your technical specifications and receive a detailed proposal — remote delivery across Brazil, Portugal, USA, Canada, and worldwide.',
      ctaBoxBtn: 'Request a Proposal Now'
    },
    serviceCard: {
      viewExample: 'View Case Study',
      viewExampleTitlePrefix: 'View case study and practical example of'
    },
    services: {
      heroTitle: 'Our Specialized Engineering Services',
      pillars: [
        {
          title: 'Parametric Modeling',
          desc: 'Accurate, structured 3D models built for rapid iteration.'
        },
        {
          title: 'Standards Compliance',
          desc: '2D drawings and GD&T per ISO, ASME, EN & ABNT standards.'
        },
        {
          title: 'Zero Rework',
          desc: 'Upfront interference checking for flawless assembly.'
        }
      ],
      catalogBadge: 'Full Catalog',
      catalogTitle: 'On-Demand Technical Solutions',
      gridHint:
        'Hover over the cards to view service details or click "View Case Study" to explore a real-world project.'
    },
    carousel: {
      logoAlt: 'Client Logo',
      title: 'Companies & Clients Served',
      subtitle:
        'Explore the projects, applied engineering methodology, and results delivered to each client.',
      itemTitlePrefix: 'View projects delivered for',
      footerNote:
        'Click on any client logo to view technical details, Before/After visuals, and achieved results.'
    },
    projects: {
      heroTitle: 'Completed Projects & Technical Methodology',
      heroLeadPart1:
        'Explore real engineering challenges faced by our clients and how the structured methodology of ',
      heroLeadPart2:
        ' (Problem → Technical Solution → Result) ensures geometric precision, standards compliance, and zero rework.',
      filterLabel: 'Filter by Client:',
      filterAll: 'All',
      servicePrefix: 'Service:',
      desktopSteps: {
        problem: '01. The Problem',
        solution: '02. Technical Solution',
        result: '03. The Result'
      },
      mobileSteps: {
        problem: '01. Problem',
        problemSub: 'Initial Scenario',
        solution: '02. Technical Solution',
        solutionSub: 'Methodology & Execution',
        result: '03. Result',
        resultSub: 'Achieved Gains'
      },
      toggleHide: 'Hide',
      toggleShow: 'View details',
      visualEvidenceTitle: 'Visual Evidence - (Before & After)',
      mobileSwitchNote: 'Click the arrow to toggle',
      tagBefore: 'BEFORE',
      tagAfter: 'AFTER',
      svgErrorText: 'INTERFERENCE / ERROR',
      svgApprovedText: 'ISO APPROVED MODEL',
      placeholderLabel: '3D Screenshot / Image Placeholder',
      placeholderDims: '(Replace with image file)',
      prevImageAria: 'Previous Image',
      nextImageAria: 'Next Image',
      fallbackBeforeTitle: 'Previous Condition',
      fallbackAfterTitle: 'Implemented Solution',
      hintToAfter: 'Click the arrow to see AFTER →',
      hintToBefore: '← Click the arrow to see BEFORE',
      ctaTitle: 'Want to bring this same precision to your project?',
      ctaDesc:
        'Send your technical specifications or part requirements for 3D modeling and detailing. Remote delivery worldwide.',
      ctaExploreBtn: 'Explore All Services',
      ctaQuoteBtn: 'Request a Quote Now'
    },
    contact: {
      heroTitle: 'Request Your Technical Quote',
      heroSubtitle:
        'Fill in your project details or contact us directly through our corporate channels. We serve clients across all of Brazil and remotely in Portugal, the USA, Canada, and worldwide — preliminary feedback within 24h.',
      scrollAria: 'Scroll to contact form',
      emailTitle: 'Commercial Email',
      emailSub: 'Send CAD files & technical specifications',
      phoneTitle: 'Phone & WhatsApp',
      coverageTitle: 'Service Coverage & Location',
      workflowTitle: 'How the Quoting Process Works',
      workflowSteps: [
        {
          strong: '1. Submit Requirements:',
          text: 'Share your project scope, required CAD file formats, and target deadlines.'
        },
        {
          strong: '2. Feasibility Assessment:',
          text: 'We evaluate geometric complexity and applicable standards (ISO / ASME / EN / ABNT).'
        },
        {
          strong: '3. Proposal & Kickoff:',
          text: 'We deliver a clear schedule and a transparent, no-surprise quote.'
        }
      ]
    },
    contactForm: {
      serviceOptions: [
        'Parametric 3D Modeling',
        '2D Technical Detailing (Manufacturing)',
        'Structural Steel & Sheet Metal Fabrication',
        'Photorealistic 3D Rendering',
        'Reverse Engineering',
        'CNC Machining & Laser Cutting Detailing',
        'CAD Conversion & Interoperability',
        'Other / Custom Engineering Project'
      ],
      successTitle: 'Request Sent Successfully!',
      successTextPart1: 'Your quote request has been forwarded directly to ',
      successTextPart2: '. Our engineering team will get back to you shortly.',
      whatsappSpeedBtn: 'Fast-Track via WhatsApp',
      sendAnotherBtn: 'Send Another Message',
      errorConfigMsg:
        'Email configuration is incomplete. Please check your .env file or environment variables.',
      errorGenericMsg:
        'Unable to submit the form automatically right now. Please contact us directly via WhatsApp or try again.',
      sendWhatsappNowBtn: 'Send via WhatsApp Now',
      nameLabel: 'Full Name / Company *',
      namePlaceholder: 'e.g., John Smith or Apex Manufacturing',
      emailLabel: 'Corporate Email *',
      emailPlaceholder: 'your.name@company.com',
      phoneLabel: 'Phone / WhatsApp *',
      phonePlaceholder: '+1 (555) 234-5678',
      serviceLabel: 'Service of Interest',
      detailsLabel: 'Project Description & Timeline *',
      detailsPlaceholder:
        'Briefly describe your requirements, part quantities, required formats (STEP, DWG, SLDPRT), country/time zone, and target deadlines...',
      submittingBtn: 'Sending Request...',
      submitBtn: 'Submit Quote Request',
      waGreeting: 'Hello VG Projetos!',
      waIntro: 'I would like to request a technical quote:',
      waService: 'Service',
      waName: 'Name',
      waEmail: 'Email',
      waPhone: 'Phone',
      waDetails: 'Details',
      waToDiscuss: 'To be discussed'
    },
    whatsapp: {
      defaultMessage:
        'Hello! I would like to request a quote for my engineering project with VG Projetos.',
      ariaLabel: 'Chat with us on WhatsApp (+55 16 98877-9241)',
      buttonLabel: 'WhatsApp'
    },
    footer: {
      rights: 'All rights reserved.',
      tagline: 'Engineering, 3D Modeling & Technical Detailing • Brazil & Worldwide'
    }
  }
};
