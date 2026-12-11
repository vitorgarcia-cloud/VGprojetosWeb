// Dados dos Clientes e Casos de Sucesso por Serviço (Multilíngue: pt-BR, pt-PT, en)
// Cada serviço segue a metodologia: Problema, Solução Técnica e Resultado.
// Possui suporte a 2 imagens (Antes e Depois) por projeto.

export const clientsProjectsDataByLang = {
  'pt-BR': [
    {
      id: 'nei',
      name: 'Nei Ultrassom',
      shortName: 'Nei Ultrassom',
      segment: 'Máquinas de Ultrassom',
      description: 'Prestador de serviço de soldagem ultrassônica',
      logoIcon: 'cliente_nei_ultra.jpg',
      projects: [
        {
          id: 'eng-rev-nei-ultra',
          serviceTypeId: 'eng-rev',
          serviceTypeName: 'Engenharia reversa',
          title: 'Engenharia reversa de um suporte para máquina de soldagem',
          problem: 'O cliente tinha o suporte físico para a máquina, mas não possuía os desenhos técnicos para sua fabricação.',
          technicalSolution: 'Engenharia reversa realizada, modelagem 3D e documentos técnicos para fabricação emitidos.',
          result: 'Documentos emitidos para a fabricação padronizada de diversas máquinas.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Suporte físico da máquina de soldagem',
              tag: 'ANTES',
              url: '/nei_eng_rev_antes.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Modelagem 3D e detalhamento 2D realizados.',
              tag: 'DEPOIS',
              url: '/nei_eng_rev_depois.jpg'
            }
          }
        }
      ]
    },
    {
      id: 'pepthus',
      name: 'Pepthus Usinagem',
      shortName: 'Pepthus',
      segment: 'Usinagem e Fabricação Mecânica',
      description: 'Empresa especializada em fabricação de peças e usinagem mecânica',
      logoIcon: 'cliente_pepthus.jpg',
      projects: [
        {
          id: 'model-pepthus',
          serviceTypeId: 'model-3d',
          serviceTypeName: 'Modelagem 3D e Detalhamento 2D',
          title: 'Modelagem e detalhamento para máquinas especiais',
          problem: 'Desenhos antigos e desatualizados, que geravam falha de comunicação entre engenharia e produção.',
          technicalSolution: 'Modelagem 3D baseada no desenho anteriormente fornecido e novos ajustes conforme solicitado pelo cliente.',
          result: 'Documentação nova emitida e fabricação no CNC com qualidade e precisão.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Desenho desatualizado e comunicação entre setores comprometida',
              tag: 'ANTES',
              url: '/pep_model3d_antes.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Modelagem 3D feita, documentos para fabricação emitidos e revisões de projetos concluídas',
              tag: 'DEPOIS',
              url: '/pep_model3d_depois.jpg'
            }
          }
        },
        {
          id: 'conv-pepthus',
          serviceTypeId: 'conv-arq',
          serviceTypeName: 'Conversão de arquivos',
          title: 'Modelagem de peças com base no desenho 2D',
          problem: 'Desenhos 2D sem arquivos tridimensionais para fabricação na máquina CNC.',
          technicalSolution: 'Conversão do desenho 2D para modelagem 3D e emissão de arquivos .STEP.',
          result: 'Tempo de fabricação acelerado e precisão garantida com a nova documentação.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Apenas desenho 2D, sem qualquer modelo tridimensional',
              tag: 'ANTES',
              url: '/pep_model3d_antes2.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Modelo 3D gerado e novo detalhamento vinculado à peça',
              tag: 'DEPOIS',
              url: '/pep_model3d_depois2.jpg'
            }
          }
        }
      ]
    },
    {
      id: 'generic',
      name: 'Empresas Metalmecânicas',
      shortName: 'generic',
      segment: 'Diversos setores',
      description: 'Segmento dedicado aos mais variados clientes industriais',
      logoIcon: '',
      projects: [
        {
          id: 'generic-table',
          serviceTypeId: 'table',
          serviceTypeName: 'Padronização',
          title: 'Padronização de Templates (Documentação)',
          problem: 'O cliente não tinha uma documentação padronizada. Isso resultava em folhas diferentes, tabelas e desenhos sem padrões, comprometendo o profissionalismo.',
          technicalSolution: 'Emitidos templates de folhas, padronização de cotas, ângulos, normas utilizadas (ISO), tabelas de corte, furos e lista de materiais (BOM).',
          result: 'Documentos padronizados evitando retrabalhos e proporcionando mais profissionalismo e valor agregado para a empresa.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Documentação bagunçada e sem padrão',
              tag: 'ANTES',
              url: '/genericTemplateAntes.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Documentação e Templates padronizados.',
              tag: 'DEPOIS',
              url: '/genericTemplateDepois.jpg'
            }
          }
        },
        {
          id: 'generic-library',
          serviceTypeId: 'library',
          serviceTypeName: 'Criação de Bibliotecas',
          title: 'Padronização de Bibliotecas CAD',
          problem: 'O cliente não tinha bibliotecas padronizadas de elementos mecânicos. Isso resultava em lista de materiais com duplicidade, retrabalho no CAD e perda de tempo procurando elementos apropriados.',
          technicalSolution: 'Criamos uma biblioteca com elementos de fixação e perfis padronizados, seguindo a norma ISO, integrada diretamente ao software CAD do cliente.',
          result: 'Eliminamos problemas com elementos duplicados e retrabalhos desnecessários, garantindo a confiabilidade da BOM e maior velocidade no desenvolvimento de projetos.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Exemplo de pasta com vários arquivos duplicados do mesmo perfil.',
              tag: 'ANTES',
              url: '/libraryAntes.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Biblioteca de perfis organizada e padronizada.',
              tag: 'DEPOIS',
              url: '/libraryDepois.jpg'
            }
          }
        },
        {
          id: 'generic-automations',
          serviceTypeId: 'automations',
          serviceTypeName: 'Automações CAD',
          title: 'Automações para Software CAD',
          problem: 'Alguns processos de modelagem e desenvolvimento de peças exigiam muito tempo com trabalho repetitivo e manual.',
          technicalSolution: 'Criamos automações utilizando desenvolvimento de software para otimizar esse processo e torná-lo mais rápido e eficaz.',
          result: 'Aumentamos significativamente a velocidade e a qualidade dos processos de modelagem e desenvolvimento das peças.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Exemplo de processo manual de modelagem',
              tag: 'ANTES',
              url: '/automationsAntes.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Resultado do processo automatizado com plugins',
              tag: 'DEPOIS',
              url: '/automationsDepois.jpg'
            }
          }
        }
      ]
    }
  ],
  'pt-PT': [
    {
      id: 'nei',
      name: 'Nei Ultrassom',
      shortName: 'Nei Ultrassom',
      segment: 'Máquinas de Ultrassons',
      description: 'Prestador de serviços de soldadura por ultrassons',
      logoIcon: 'cliente_nei_ultra.jpg',
      projects: [
        {
          id: 'eng-rev-nei-ultra',
          serviceTypeId: 'eng-rev',
          serviceTypeName: 'Engenharia inversa',
          title: 'Engenharia inversa de um suporte para máquina de soldadura',
          problem: 'O cliente dispunha do suporte físico da máquina, mas não possuía os desenhos técnicos para o seu fabrico.',
          technicalSolution: 'Engenharia inversa executada, modelação 3D concluída e desenhos técnicos de fabrico emitidos.',
          result: 'Documentação técnica emitida permitindo o fabrico em série de diversas máquinas.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Suporte físico da máquina de soldadura',
              tag: 'ANTES',
              url: '/nei_eng_rev_antes.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Modelação 3D e desenho técnico 2D concluídos.',
              tag: 'DEPOIS',
              url: '/nei_eng_rev_depois.jpg'
            }
          }
        }
      ]
    },
    {
      id: 'pepthus',
      name: 'Pepthus Usinagem',
      shortName: 'Pepthus',
      segment: 'Maquinação e Fabrico Mecânico',
      description: 'Empresa especializada no fabrico de peças e maquinação mecânica de precisão',
      logoIcon: 'cliente_pepthus.jpg',
      projects: [
        {
          id: 'model-pepthus',
          serviceTypeId: 'model-3d',
          serviceTypeName: 'Modelação 3D e Desenho Técnico 2D',
          title: 'Modelação e detalhamento para máquinas especiais',
          problem: 'Desenhos antigos e desatualizados que geravam falhas de comunicação entre a engenharia e a produção.',
          technicalSolution: 'Modelação 3D com base nos desenhos anteriores e implementação de novos ajustes técnicos solicitados pelo cliente.',
          result: 'Nova documentação técnica emitida e maquinação CNC executada com elevada qualidade e precisão.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Desenho desatualizado e comunicação comprometida entre setores',
              tag: 'ANTES',
              url: '/pep_model3d_antes.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Modelação 3D concluída, documentação de fabrico emitida e revisões finalizadas',
              tag: 'DEPOIS',
              url: '/pep_model3d_depois.jpg'
            }
          }
        },
        {
          id: 'conv-pepthus',
          serviceTypeId: 'conv-arq',
          serviceTypeName: 'Conversão de ficheiros',
          title: 'Modelação de peças com base em desenho 2D',
          problem: 'Desenhos 2D sem ficheiros tridimensionais para programação e fabrico em centro de maquinação CNC.',
          technicalSolution: 'Conversão do desenho 2D para modelação 3D paramétrica e exportação de ficheiros .STEP.',
          result: 'Tempo de fabrico reduzido e precisão dimensional garantida com a nova documentação.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Apenas desenho 2D, sem qualquer modelo tridimensional',
              tag: 'ANTES',
              url: '/pep_model3d_antes2.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Modelo 3D gerado e novo desenho técnico associado à peça',
              tag: 'DEPOIS',
              url: '/pep_model3d_depois2.jpg'
            }
          }
        }
      ]
    },
    {
      id: 'generic',
      name: 'Empresas Metalomecânicas',
      shortName: 'generic',
      segment: 'Diversos setores industriais',
      description: 'Segmento dedicado aos mais variados clientes da indústria metalomecânica',
      logoIcon: '',
      projects: [
        {
          id: 'generic-table',
          serviceTypeId: 'table',
          serviceTypeName: 'Normalização',
          title: 'Normalização de Templates (Documentação Técnica)',
          problem: 'O cliente não dispunha de documentação normalizada, resultando em folhas diferentes, tabelas inconsistentes e desenhos sem padrão técnico.',
          technicalSolution: 'Criação de templates de folhas, normalização de cotas, ângulos, normas aplicáveis (ISO), tabelas de corte, furação e listas de materiais (BOM).',
          result: 'Documentação uniforme que elimina retrabalhos e confere maior rigor técnico e profissionalismo à empresa.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Documentação desorganizada e sem normalização',
              tag: 'ANTES',
              url: '/genericTemplateAntes.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Documentação e Templates normalizados segundo normas ISO.',
              tag: 'DEPOIS',
              url: '/genericTemplateDepois.jpg'
            }
          }
        },
        {
          id: 'generic-library',
          serviceTypeId: 'library',
          serviceTypeName: 'Criação de Bibliotecas',
          title: 'Normalização de Bibliotecas CAD',
          problem: 'Ausência de bibliotecas normalizadas de componentes mecânicos, originando duplicações na lista de materiais (BOM), retrabalho em CAD e perda de tempo em projeto.',
          technicalSolution: 'Desenvolvimento de uma biblioteca de elementos de fixação e perfis normalizados (ISO), diretamente integrada no software CAD do cliente.',
          result: 'Eliminação de componentes duplicados e retrabalhos, assegurando a fiabilidade da BOM e maior rapidez no desenvolvimento de projetos.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Exemplo de pasta com múltiplos ficheiros repetidos do mesmo perfil.',
              tag: 'ANTES',
              url: '/libraryAntes.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Biblioteca de perfis estruturada e normalizada.',
              tag: 'DEPOIS',
              url: '/libraryDepois.jpg'
            }
          }
        },
        {
          id: 'generic-automations',
          serviceTypeId: 'automations',
          serviceTypeName: 'Automatizações CAD',
          title: 'Automatizações para Software CAD',
          problem: 'Vários processos de modelação e desenvolvimento de peças exigiam demasiado tempo devido a tarefas manuais e repetitivas.',
          technicalSolution: 'Desenvolvimento de plugins e automatizações à medida para otimizar o fluxo de trabalho CAD, tornando-o mais rápido e eficaz.',
          result: 'Aumento expressivo na velocidade e qualidade dos processos de modelação e engenharia de produto.',
          images: {
            before: {
              title: 'Antes:',
              description: 'Exemplo de processo manual de modelação',
              tag: 'ANTES',
              url: '/automationsAntes.jpg'
            },
            after: {
              title: 'Depois:',
              description: 'Resultado do processo automatizado com plugins dedicados',
              tag: 'DEPOIS',
              url: '/automationsDepois.jpg'
            }
          }
        }
      ]
    }
  ],
  en: [
    {
      id: 'nei',
      name: 'Nei Ultrassom',
      shortName: 'Nei Ultrassom',
      segment: 'Ultrasonic Welding Machinery',
      description: 'Ultrasonic welding equipment & specialized industrial services provider',
      logoIcon: 'cliente_nei_ultra.jpg',
      projects: [
        {
          id: 'eng-rev-nei-ultra',
          serviceTypeId: 'eng-rev',
          serviceTypeName: 'Reverse Engineering',
          title: 'Reverse engineering of a custom ultrasonic welding machine bracket',
          problem: 'The client had the physical bracket for the machine, but lacked any CAD models or manufacturing drawings to reproduce it.',
          technicalSolution: 'Complete reverse engineering performed, parametric 3D model created, and full manufacturing technical drawings issued.',
          result: 'Production-ready documentation delivered, enabling repeatable manufacturing across multiple machines.',
          images: {
            before: {
              title: 'Before:',
              description: 'Physical welding machine bracket without drawings',
              tag: 'BEFORE',
              url: '/nei_eng_rev_antes.jpg'
            },
            after: {
              title: 'After:',
              description: 'Complete 3D CAD model and 2D manufacturing drawings.',
              tag: 'AFTER',
              url: '/nei_eng_rev_depois.jpg'
            }
          }
        }
      ]
    },
    {
      id: 'pepthus',
      name: 'Pepthus Usinagem',
      shortName: 'Pepthus',
      segment: 'CNC Machining & Mechanical Manufacturing',
      description: 'Company specialized in custom mechanical part manufacturing and precision CNC machining',
      logoIcon: 'cliente_pepthus.jpg',
      projects: [
        {
          id: 'model-pepthus',
          serviceTypeId: 'model-3d',
          serviceTypeName: '3D Modeling & 2D Detailing',
          title: '3D modeling and technical detailing for special-purpose machinery',
          problem: 'Legacy, outdated drawings were causing miscommunication and errors between engineering and shop-floor production.',
          technicalSolution: 'Parametric 3D modeling built from legacy documentation along with engineering revisions requested by the client.',
          result: 'Updated manufacturing documentation issued, ensuring accurate, high-quality CNC production.',
          images: {
            before: {
              title: 'Before:',
              description: 'Outdated drawing causing cross-department communication issues',
              tag: 'BEFORE',
              url: '/pep_model3d_antes.jpg'
            },
            after: {
              title: 'After:',
              description: '3D model completed, manufacturing drawings issued, and design revisions finalized',
              tag: 'AFTER',
              url: '/pep_model3d_depois.jpg'
            }
          }
        },
        {
          id: 'conv-pepthus',
          serviceTypeId: 'conv-arq',
          serviceTypeName: 'CAD File Conversion',
          title: '3D part modeling from legacy 2D drawings',
          problem: '2D drawings lacked 3D CAD files required for CAM programming on CNC machining centers.',
          technicalSolution: 'Conversion of 2D drawings into accurate 3D solid models and export of production-ready .STEP files.',
          result: 'Accelerated CNC setup and machining lead time with guaranteed dimensional accuracy.',
          images: {
            before: {
              title: 'Before:',
              description: '2D drawing only, without any 3D solid geometry',
              tag: 'BEFORE',
              url: '/pep_model3d_antes2.jpg'
            },
            after: {
              title: 'After:',
              description: '3D CAD model generated with associative 2D detailing linked to the part',
              tag: 'AFTER',
              url: '/pep_model3d_depois2.jpg'
            }
          }
        }
      ]
    },
    {
      id: 'generic',
      name: 'Metalworking & Industrial Companies',
      shortName: 'generic',
      segment: 'Multiple Industrial Sectors',
      description: 'Engineering solutions delivered across diverse metalworking and manufacturing clients',
      logoIcon: '',
      projects: [
        {
          id: 'generic-table',
          serviceTypeId: 'table',
          serviceTypeName: 'Standardization',
          title: 'CAD Drawing Templates & Documentation Standardization',
          problem: 'The client lacked standardized engineering documentation, leading to inconsistent title blocks, tables, and unstandardized shop drawings.',
          technicalSolution: 'Developed standardized drawing sheet templates, dimensioning styles, ISO standards, cut lists, hole tables, and automated Bills of Materials (BOM).',
          result: 'Consistent, professional technical documentation that eliminates rework and adds clear value to engineering deliverables.',
          images: {
            before: {
              title: 'Before:',
              description: 'Inconsistent and unstandardized drawing documentation',
              tag: 'BEFORE',
              url: '/genericTemplateAntes.jpg'
            },
            after: {
              title: 'After:',
              description: 'Standardized ISO templates and automated BOM documentation.',
              tag: 'AFTER',
              url: '/genericTemplateDepois.jpg'
            }
          }
        },
        {
          id: 'generic-library',
          serviceTypeId: 'library',
          serviceTypeName: 'CAD Library Creation',
          title: 'Standardized Mechanical CAD Libraries',
          problem: 'Lack of standardized mechanical component libraries caused duplicate BOM entries, CAD rework, and wasted engineering hours searching for parts.',
          technicalSolution: 'Built a standardized ISO library of fasteners and structural profiles seamlessly linked to the client’s CAD environment.',
          result: 'Eliminated duplicate components and BOM errors while significantly accelerating assembly design workflows.',
          images: {
            before: {
              title: 'Before:',
              description: 'Folder cluttered with duplicate files of the same structural profile.',
              tag: 'BEFORE',
              url: '/libraryAntes.jpg'
            },
            after: {
              title: 'After:',
              description: 'Clean, organized, and standardized CAD profile library.',
              tag: 'AFTER',
              url: '/libraryDepois.jpg'
            }
          }
        },
        {
          id: 'generic-automations',
          serviceTypeId: 'automations',
          serviceTypeName: 'CAD Automation',
          title: 'Custom CAD Software Automations & Plugins',
          problem: 'Repetitive, manual part modeling and configuration tasks were consuming excessive engineering hours.',
          technicalSolution: 'Developed custom CAD software plugins and API automations to streamline repetitive modeling workflows.',
          result: 'Dramatically increased design speed, consistency, and quality across part development processes.',
          images: {
            before: {
              title: 'Before:',
              description: 'Time-consuming manual CAD modeling workflow',
              tag: 'BEFORE',
              url: '/automationsAntes.jpg'
            },
            after: {
              title: 'After:',
              description: 'Automated CAD generation powered by custom plugins',
              tag: 'AFTER',
              url: '/automationsDepois.jpg'
            }
          }
        }
      ]
    }
  ]
};

export const clientsProjectsData = clientsProjectsDataByLang['pt-BR'];

export function getClientsProjectsData(lang = 'pt-BR') {
  return clientsProjectsDataByLang[lang] || clientsProjectsDataByLang['pt-BR'];
}
