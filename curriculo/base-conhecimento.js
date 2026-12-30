/*
  BASE DE CONHECIMENTO
  Este é o arquivo que a análise consulta. Edite aqui para melhorar os resultados:
  nenhum outro arquivo precisa mudar.

  Formato das competências, uma por linha:
    Nome | sinônimo; sinônimo | competências parecidas (valem meio ponto)
  - Maiúsculas e acentos não importam.
  - Sinônimo terminado em * aceita qualquer final (negocia* = negociação, negociar...).
  - Sinônimo com ~ é uma ferramenta específica: se a vaga pede Google Ads e a pessoa
    só tem Meta Ads, vale como parecido, não como igual.
  - Sinônimo com ! só vale se escrito com essas maiúsculas (evita confundir "R" ou "Go").
*/

/* ---------- 1. COMPETÊNCIAS POR ÁREA ---------- */
export const AREAS = {
  desenvolvimento: { nome: 'Desenvolvimento de software', itens: `
JavaScript | javascript; ecmascript; js | TypeScript; Node.js
TypeScript | typescript | JavaScript
React | react; reactjs; react.js | Vue.js; Angular; Next.js; React Native
Next.js | next.js; nextjs | React; Nuxt
Nuxt | nuxt; nuxt.js | Vue.js; Next.js
Vue.js | vue; vue.js; vuejs | React; Angular; Nuxt
Angular | angular; angularjs | React; Vue.js
Svelte | svelte; sveltekit | React; Vue.js
HTML | html; html5 |
CSS | css; css3; sass; scss; less css | Tailwind CSS; Bootstrap
Tailwind CSS | tailwind; tailwindcss | CSS; Bootstrap
Bootstrap | bootstrap | CSS; Tailwind CSS
Node.js | node.js; nodejs; node js; express.js; nestjs; nest.js | JavaScript; TypeScript
Java | java; java 8; java 11; java 17; java 21 | Kotlin; C#; Spring
Spring | spring; spring boot; springboot; spring cloud | Java
Kotlin | kotlin | Java; Android
Swift | swift; swiftui | iOS
C# | c#; csharp; c sharp | .NET; Java
.NET | .net; asp.net; dotnet; .net core | C#
C++ | c++ | Rust
PHP | php | Laravel
Laravel | ~laravel; ~symfony; ~codeigniter | PHP
Python | python | R; Django
Django | ~django; ~flask; ~fastapi | Python
Ruby on Rails | ruby; rails; ruby on rails | Python; PHP
Go | golang; !Go | Rust; Java
Rust | rust | C++; Go
Android | android; android studio; jetpack compose | Kotlin; Flutter; React Native
iOS | ios; xcode | Swift; Flutter; React Native
Flutter | flutter; dart | React Native; Android; iOS
React Native | react native | Flutter; React
API REST | api rest; apis rest; rest api; restful; api restful; apis restful; integracao de apis; integracoes via api; apis | GraphQL; Microsserviços
GraphQL | graphql; apollo | API REST
Microsserviços | microsservicos; microservicos; microservices; arquitetura distribuida | API REST; Mensageria
Mensageria | mensageria; ~kafka; ~rabbitmq; ~sqs; ~pub/sub; ~activemq | Microsserviços
Git | git; github; gitlab; bitbucket; versionamento de codigo; controle de versao |
Testes automatizados | testes automatizados; testes unitarios; teste unitario; ~jest; ~junit; ~cypress; ~selenium; ~playwright; tdd; ~pytest; testes de integracao | Garantia de qualidade (QA)
Garantia de qualidade (QA) | quality assurance; !QA; analista de testes; testes de software; plano de testes; casos de teste; testes funcionais | Testes automatizados
Clean Code | clean code; solid; design patterns; padroes de projeto; boas praticas de programacao; codigo limpo | Arquitetura de software
Arquitetura de software | arquitetura de software; clean architecture; ddd; domain driven design; arquitetura hexagonal | Clean Code; Microsserviços
Code review | code review; revisao de codigo; pull request; pull requests | Git
WordPress | wordpress; elementor; woocommerce | PHP
Delphi | delphi; !Pascal |
COBOL | cobol; mainframe |
ABAP | abap | SAP
Low-code | low-code; low code; no-code; ~bubble; ~power apps; ~powerapps; ~outsystems; ~mendix; ~n8n; ~zapier; make.com | Automação de processos
Unity | unity; unity3d | Unreal Engine; C#
Unreal Engine | unreal; unreal engine | Unity; C++
` },
  dados: { nome: 'Dados e inteligência artificial', itens: `
SQL | sql; t-sql; pl/sql; consultas sql; queries | PostgreSQL; MySQL; SQL Server; Oracle Database
PostgreSQL | postgresql; postgres | SQL; MySQL; SQL Server
MySQL | mysql; mariadb | SQL; PostgreSQL
SQL Server | sql server; mssql | SQL; PostgreSQL; Oracle Database
Oracle Database | oracle database; oracle db; banco oracle | SQL; SQL Server
MongoDB | ~mongodb; mongo; nosql; ~dynamodb; ~cassandra; ~firebase | Redis
Redis | ~redis; ~memcached | MongoDB
Power BI | power bi; powerbi; dax; power query | Tableau; Looker; Excel avançado
Tableau | tableau | Power BI; Looker
Looker | ~looker; looker studio; data studio; ~metabase; ~qlik; ~qlikview; ~qlik sense | Power BI; Tableau
R | !R; rstudio; tidyverse | Python
Pandas | pandas; numpy | Python
Análise de dados | analise de dados; analises de dados; analisar dados; data analysis; data analytics; analista de dados; dados analiticos | Dashboards e relatórios; Business Intelligence
Business Intelligence | business intelligence; !BI; inteligencia de negocios; inteligencia de mercado | Análise de dados; Power BI
Dashboards e relatórios | dashboard; dashboards; relatorio gerencial; relatorios gerenciais; paineis gerenciais; elaboracao de relatorios; relatorios | Power BI; Análise de dados; Indicadores (KPIs)
Indicadores (KPIs) | kpi; kpis; indicadores; indicadores de desempenho; okr; okrs; metricas | Dashboards e relatórios
Estatística | estatistica; estatistico; regressao; teste de hipotese; inferencia | Análise de dados; Machine learning
Machine learning | machine learning; aprendizado de maquina; scikit-learn; xgboost; modelos preditivos; modelagem preditiva | Estatística; Deep learning; Python
Deep learning | deep learning; ~tensorflow; ~pytorch; ~keras; redes neurais; visao computacional | Machine learning
IA generativa | ia generativa; inteligencia artificial generativa; llm; llms; chatgpt; claude; gemini; copilot; prompt engineering; engenharia de prompt; langchain; rag | Machine learning
Engenharia de dados | engenharia de dados; data engineer; etl; elt; pipeline de dados; pipelines de dados; ~airflow; ~dbt; data warehouse; data lake | SQL; Spark
Spark | spark; pyspark; ~databricks; ~hadoop; big data | Engenharia de dados
BigQuery | ~bigquery; ~snowflake; ~redshift | SQL; Engenharia de dados
Modelagem de dados | modelagem de dados; modelagem dimensional; star schema | SQL; Engenharia de dados
Governança de dados | governanca de dados; data governance; qualidade de dados | LGPD
` },
  infraestrutura: { nome: 'Infraestrutura, nuvem e segurança', itens: `
AWS | aws; amazon web services; ec2; lambda | Azure; Google Cloud
Azure | azure; microsoft azure | AWS; Google Cloud
Google Cloud | google cloud; gcp | AWS; Azure
Docker | docker; conteineres; containers; docker compose | Kubernetes
Kubernetes | kubernetes; k8s; openshift; eks; aks; gke | Docker
Terraform | ~terraform; ~ansible; infraestrutura como codigo; infrastructure as code; ~cloudformation; ~puppet | AWS; Azure
CI/CD | ci/cd; cicd; ci cd; integracao continua; entrega continua; ~jenkins; ~github actions; ~gitlab ci; ~azure devops | DevOps
DevOps | devops; sre; site reliability | CI/CD; Docker
Linux | linux; ubuntu; red hat; debian; shell script; bash | Windows Server
Windows Server | windows server; active directory; gpo | Linux
Redes | redes de computadores; tcp/ip; cisco; mikrotik; vpn; dns; dhcp; roteadores; switches; infraestrutura de redes | Suporte técnico
Virtualização | ~vmware; ~hyper-v; virtualizacao; ~proxmox | Windows Server
Monitoramento | ~zabbix; ~grafana; ~prometheus; ~datadog; ~new relic; observabilidade; ~nagios | DevOps
Suporte técnico | suporte tecnico; help desk; helpdesk; service desk; suporte ao usuario; suporte a usuarios; suporte n1; suporte n2; manutencao de computadores | Atendimento ao cliente; Redes
ITIL | itil; itsm; ~servicenow; ~glpi | Suporte técnico
Segurança da informação | seguranca da informacao; ciberseguranca; cybersecurity; iso 27001; siem; soc; pentest; firewall; gestao de vulnerabilidades | LGPD; Redes
LGPD | lgpd; protecao de dados; privacidade de dados; gdpr; dpo | Compliance; Segurança da informação
` },
  design: { nome: 'Design e experiência do usuário', itens: `
Figma | ~figma; ~sketch; ~adobe xd; ~framer | Prototipação
UX Design | ux; ux design; experiencia do usuario; user experience; ux/ui; ui/ux | UI Design; Pesquisa com usuários
UI Design | ui; ui design; interface do usuario; design de interface; design de interfaces | UX Design; Figma
Prototipação | prototipacao; prototipos; wireframe; wireframes; prototipagem | Figma
Design system | design system; design systems; biblioteca de componentes | UI Design
Pesquisa com usuários | pesquisa com usuarios; ux research; testes de usabilidade; teste de usabilidade; entrevistas com usuarios | UX Design
Photoshop | photoshop | Canva; Illustrator
Illustrator | ~illustrator; ~coreldraw; ~corel draw | Photoshop
InDesign | indesign; diagramacao | Illustrator
Pacote Adobe | pacote adobe; adobe creative; creative cloud; suite adobe | Photoshop; Illustrator; Edição de vídeo
Canva | canva | Photoshop
Edição de vídeo | edicao de video; edicao de videos; ~premiere; ~after effects; ~davinci resolve; ~capcut; ~final cut; motion design; motion graphics; editor de video | Pacote Adobe
Fotografia | fotografia; lightroom; fotografo; fotografa | Photoshop
Identidade visual | identidade visual; branding; gestao de marca; design grafico; designer grafico | Illustrator; Photoshop
Modelagem 3D | blender; 3ds max; modelagem 3d; maya; cinema 4d |
` },
  marketing: { nome: 'Marketing e comunicação', itens: `
Marketing digital | marketing digital; marketing online; estrategia digital | Tráfego pago; Redes sociais
Tráfego pago | trafego pago; midia paga; ~google ads; ~meta ads; ~facebook ads; ~tiktok ads; ~linkedin ads; ~google adwords; performance de midia; compra de midia; midia programatica | Marketing digital; Google Analytics
SEO | seo; otimizacao para buscadores; ~semrush; ~ahrefs; search console | Marketing de conteúdo
Google Analytics | google analytics; ga4; google tag manager; gtm; analytics | Tráfego pago; Análise de dados
Redes sociais | redes sociais; social media; midias sociais; instagram; tiktok; gestao de redes | Marketing de conteúdo
Marketing de conteúdo | marketing de conteudo; producao de conteudo; criacao de conteudo; content marketing; calendario editorial | Redação e copywriting; SEO
Redação e copywriting | redacao publicitaria; copywriting; copywriter; copy; redator; redatora; redacao; ux writing; revisao de textos | Marketing de conteúdo
E-mail marketing | e-mail marketing; email marketing; ~mailchimp; newsletter; regua de relacionamento | Automação de marketing
Automação de marketing | automacao de marketing; ~rd station; ~hubspot; ~marketo; inbound marketing; inbound; nutricao de leads | E-mail marketing; CRM
Growth | growth; growth hacking; cro; otimizacao de conversao; teste a/b; testes a/b; funil de conversao | Tráfego pago
E-commerce | e-commerce; ecommerce; loja virtual; ~shopify; ~vtex; marketplace; marketplaces; ~magento; ~tray; ~nuvemshop | Vendas
Assessoria de imprensa | assessoria de imprensa; relacoes publicas; imprensa; release; jornalismo | Comunicação interna
Comunicação interna | comunicacao interna; endomarketing; comunicacao corporativa; comunicacao institucional | Assessoria de imprensa
Eventos | organizacao de eventos; producao de eventos; eventos corporativos; cerimonial | Marketing de relacionamento
Trade marketing | trade marketing; merchandising; ponto de venda; pdv; promotor de vendas | Vendas
Marketing de relacionamento | marketing de relacionamento; fidelizacao; fidelizacao de clientes; programa de fidelidade | Sucesso do cliente; CRM
Pesquisa de mercado | pesquisa de mercado; analise de concorrencia; benchmarking; benchmark; analise de mercado | Business Intelligence
` },
  vendas: { nome: 'Vendas e atendimento', itens: `
Vendas | vendas; vender; vendedor; vendedora; venda consultiva; vendas consultivas; consultor de vendas; executivo de vendas; area comercial; comercial | Prospecção; Negociação
Prospecção | prospeccao; prospectar; cold call; cold calling; outbound; sdr; bdr; geracao de leads; captacao de clientes; novos negocios | Vendas
Vendas B2B | b2b; vendas corporativas; contas corporativas; key account; grandes contas; gestao de contas | Vendas; Gestão de carteira
Vendas B2C | b2c; venda direta; varejo; loja; vendas no varejo | Vendas
Inside sales | inside sales; vendas internas; televendas; telemarketing; call center | Vendas; Atendimento ao cliente
Gestão de carteira | carteira de clientes; gestao de carteira; pos-venda; pos venda; account manager; gerente de contas | Sucesso do cliente; Vendas
CRM | crm; ~salesforce; ~pipedrive; hubspot crm; ~zoho; ~bitrix; rd station crm; funil de vendas; pipeline de vendas | Vendas
Negociação | negocia*; fechamento de contratos; closer | Vendas; Compras
Metas comerciais | metas de vendas; batimento de metas; metas comerciais; atingimento de metas; superacao de metas; meta mensal | Vendas; Indicadores (KPIs)
Atendimento ao cliente | atendimento ao cliente; atendimento a clientes; atendimento ao publico; atender clientes; sac; customer service; atendente; atendimento | Sucesso do cliente; Suporte técnico
Sucesso do cliente | customer success; sucesso do cliente; onboarding de clientes; churn; nps; retencao de clientes; customer experience; experiencia do cliente | Atendimento ao cliente; Gestão de carteira
Zendesk | ~zendesk; ~freshdesk; ~intercom; ~movidesk; ~blip | Atendimento ao cliente
Operação de caixa | operador de caixa; operadora de caixa; caixa de loja; abertura e fechamento de caixa; fechamento de caixa; frente de caixa | Atendimento ao cliente; Contas a pagar e receber
Cobrança | cobranca; recuperacao de credito; inadimplencia | Negociação; Contas a pagar e receber
Representação comercial | representante comercial; vendas externas; vendedor externo | Vendas
` },
  financas: { nome: 'Finanças, contabilidade e fiscal', itens: `
Contas a pagar e receber | contas a pagar; contas a receber; contas a pagar e receber; cap/car | Fluxo de caixa; Conciliação bancária
Fluxo de caixa | fluxo de caixa; tesouraria; cash flow; gestao de caixa | Contas a pagar e receber
Conciliação bancária | conciliacao bancaria; conciliacoes bancarias; conciliacao; conciliacoes | Contas a pagar e receber
Faturamento | faturamento; emissao de notas; emissao de notas fiscais; nota fiscal; notas fiscais; nf-e; nfe | Rotinas fiscais
Contabilidade | contabilidade; contabil; fechamento contabil; balancete; balanco patrimonial; lancamentos contabeis; contador; contadora | Rotinas fiscais; Controladoria
Rotinas fiscais | fiscal; escrituracao fiscal; apuracao de impostos; tributario; tributaria; icms; pis; cofins; iss; sped; obrigacoes acessorias; simples nacional; lucro real; lucro presumido; reforma tributaria | Contabilidade
Controladoria | controladoria; controller; custos; gestao de custos; analise de custos | FP&A; Contabilidade
FP&A | fp&a; planejamento financeiro; orcamento; budget; forecast; orcamentario; orcamentaria; analise de variacao | Controladoria; Modelagem financeira
Modelagem financeira | modelagem financeira; valuation; analise de investimentos; viabilidade financeira; analise financeira; !DRE | FP&A
IFRS | ifrs; cpc; us gaap; normas contabeis | Contabilidade; Auditoria
Auditoria | auditoria; auditor; auditora; controles internos; sox; big four | Compliance; Contabilidade
Crédito | analise de credito; concessao de credito; credito e cobranca; risco de credito | Gestão de riscos
Gestão de riscos | gestao de riscos; analise de riscos; risk management; matriz de risco | Auditoria; Compliance
Mercado financeiro | mercado financeiro; renda fixa; renda variavel; fundos de investimento; mercado de capitais; assessor de investimentos | Modelagem financeira
Serviços bancários | bancario; bancaria; correspondente bancario; produtos bancarios; agencia bancaria | Atendimento ao cliente; Crédito
Seguros | seguros; corretor de seguros; sinistro; sinistros; apolice | Vendas
` },
  rh: { nome: 'Recursos humanos e departamento pessoal', itens: `
Recrutamento e seleção | recrutamento; recrutamento e selecao; r&s; talent acquisition; tech recruiter; hunting; triagem de curriculos; entrevistas por competencia | Gestão de pessoas
Departamento pessoal | departamento pessoal; !DP; folha de pagamento; folha de pagto; admissao e demissao; admissao; rescisao; rescisoes; ferias; esocial; fgts; ponto eletronico; controle de ponto | Legislação trabalhista
Legislação trabalhista | clt; legislacao trabalhista; direito do trabalho; trabalhista | Departamento pessoal
Benefícios e remuneração | cargos e salarios; remuneracao; gestao de beneficios; administracao de beneficios; pesquisa salarial | Departamento pessoal
Treinamento e desenvolvimento | treinamento e desenvolvimento; t&d; treinamentos; treinamento; universidade corporativa; capacitacao; lms; trilhas de aprendizagem | Gestão de pessoas
Gestão de desempenho | avaliacao de desempenho; gestao de desempenho; pdi; feedback estruturado; 9box; nine box | Gestão de pessoas
Clima e cultura | clima organizacional; cultura organizacional; employer branding; engajamento de colaboradores; employee experience; diversidade e inclusao | Gestão de pessoas; Comunicação interna
Business partner | business partner; hrbp; bp de rh | Gestão de pessoas
Gupy | ~gupy; ~kenoby; ~solides; !ATS; senior rh; feedz | Recrutamento e seleção
` },
  juridico: { nome: 'Jurídico e compliance', itens: `
Contratos | contratos; gestao de contratos; elaboracao de contratos; analise de contratos; analise contratual; minutas; direito contratual | Direito civil
Direito civil | direito civil; contencioso civel; civel | Contratos; Contencioso
Contencioso | contencioso; audiencias; peticoes; pecas processuais; processos judiciais; recursos judiciais | Direito civil
Direito tributário | direito tributario; contencioso tributario; consultivo tributario | Rotinas fiscais
Direito societário | societario; m&a; fusoes e aquisicoes; atos societarios | Contratos
Compliance | compliance; conformidade; anticorrupcao; codigo de conduta; lei anticorrupcao | Auditoria; LGPD
OAB | oab; registro na ordem |
PJe | pje; projudi; e-saj; esaj; projuris; acompanhamento processual; controle de prazos processuais | Contencioso
Licitações | licitacao; licitacoes; pregao; pregao eletronico; lei 14.133; lei 8.666; contratacoes publicas | Contratos; Compras
Propriedade intelectual | propriedade intelectual; registro de marca; inpi; direitos autorais | Contratos
` },
  operacoes: { nome: 'Logística, compras e operações', itens: `
Logística | logistica; supply chain; cadeia de suprimentos; expedicao; distribuicao | Controle de estoque; Transporte
Controle de estoque | controle de estoque; gestao de estoque; estoque; inventario; inventarios; almoxarifado; estoquista; almoxarife | Logística
Transporte | transporte; transportes; frete; fretes; roteirizacao; gestao de frota; frota; tms | Logística
WMS | wms; separacao de pedidos; picking; packing; enderecamento de estoque; coletor de dados | Controle de estoque
Compras | compras; comprador; compradora; procurement; suprimentos; strategic sourcing; cotacao; cotacoes; gestao de fornecedores; fornecedores | Negociação; Logística
Comércio exterior | comercio exterior; comex; importacao; exportacao; desembaraco aduaneiro; incoterms; siscomex | Logística
PCP | pcp; planejamento e controle de producao; planejamento de producao; s&op; planejamento de demanda; previsao de demanda | Produção industrial
Produção industrial | producao industrial; linha de producao; operador de producao; auxiliar de producao; operador de maquinas; operacao de maquinas; chao de fabrica | PCP; Lean Manufacturing
Lean Manufacturing | lean; lean manufacturing; kaizen; 5s; kanban; toc; tpm; producao enxuta | Six Sigma; Melhoria contínua
Six Sigma | six sigma; seis sigma; green belt; black belt; dmaic | Lean Manufacturing
Melhoria contínua | melhoria continua; melhoria de processos; otimizacao de processos; mapeamento de processos; bpmn; bpm; gestao de processos; processos | Lean Manufacturing; Automação de processos
Automação de processos | automacao de processos; rpa; ~uipath; ~power automate; automacoes | Melhoria contínua; Low-code
Gestão da qualidade | gestao da qualidade; controle de qualidade; iso 9001; ishikawa; pdca; fmea; msa; cep; nao conformidades; inspecao de qualidade; metrologia; sistema de gestao | Melhoria contínua; Auditoria
Empilhadeira | empilhadeira; operador de empilhadeira; paleteira; nr 11; nr11; nr-11 | Logística
CNH B | cnh b; cnh categoria b; categoria b; carteira de motorista; habilitacao b; cnh ab | CNH C, D ou E
CNH C, D ou E | cnh c; cnh d; cnh e; categoria c; categoria d; categoria e; mopp; motorista carreteiro | Transporte
` },
  engenharia: { nome: 'Engenharia, manutenção e construção', itens: `
AutoCAD | autocad; auto cad | Revit; SolidWorks
Revit | ~revit; bim; ~archicad; ~navisworks | AutoCAD
SolidWorks | ~solidworks; ~inventor; ~catia; ~solid edge; nx; ~creo | AutoCAD
Sketchup | sketchup; v-ray; vray; enscape; lumion | Revit; Modelagem 3D
Gestão de obras | gestao de obras; acompanhamento de obras; obras; construcao civil; canteiro de obras; engenheiro civil; engenheira civil; mestre de obras; diario de obra | MS Project
Orçamento de obras | orcamento de obras; sinapi; composicao de custos; quantitativo; levantamento quantitativo | Gestão de obras
Manutenção industrial | manutencao industrial; manutencao mecanica; manutencao preventiva; manutencao corretiva; manutencao preditiva; mecanico industrial; manutencao de equipamentos | Elétrica
Manutenção predial | manutencao predial; facilities; zeladoria; conservacao predial | Manutenção industrial
Elétrica | eletrica; eletricista; instalacoes eletricas; comandos eletricos; nr 10; nr10; nr-10; alta tensao; baixa tensao | Manutenção industrial
Automação industrial | automacao industrial; clp; plc; scada; ihm; siemens tia; instrumentacao | Elétrica
Hidráulica | hidraulica; pneumatica; encanador; instalacoes hidraulicas | Manutenção predial
Solda | solda; soldador; soldagem; mig; tig; eletrodo revestido | Usinagem
Usinagem | usinagem; cnc; torno; fresadora; torneiro mecanico | Solda
Refrigeração | refrigeracao; climatizacao; ar condicionado; pmoc; hvac | Manutenção predial
Segurança do trabalho | seguranca do trabalho; tecnico de seguranca; cipa; epi; epis; !PGR; ppra; sst; sso; nrs; normas regulamentadoras; analise de risco | Gestão da qualidade
Trabalho em altura | trabalho em altura; nr 35; nr35; nr-35 | Segurança do trabalho
Meio ambiente | meio ambiente; gestao ambiental; licenciamento ambiental; iso 14001; esg; sustentabilidade; residuos | Gestão da qualidade
Topografia | topografia; geoprocessamento; gis; arcgis; qgis; georreferenciamento | AutoCAD
Energia solar | energia solar; fotovoltaico; fotovoltaica | Elétrica
Agronegócio | agronegocio; agronomia; agricola; safra; pecuaria; defensivos; manejo |
MATLAB | matlab; simulink | Python
` },
  saude: { nome: 'Saúde', itens: `
Enfermagem | enfermagem; enfermeiro; enfermeira; tecnico de enfermagem; tecnica de enfermagem; auxiliar de enfermagem | Cuidados com pacientes
COREN | coren |
CRM médico | crm ativo; medico; medica; residencia medica; clinica medica |
Cuidados com pacientes | cuidados com pacientes; assistencia ao paciente; assistencia direta; cuidador; cuidadora; sinais vitais; administracao de medicamentos; curativos | Enfermagem
UTI e emergência | uti; terapia intensiva; urgencia e emergencia; pronto socorro; pronto atendimento; acls; bls; suporte basico de vida | Enfermagem
Farmácia | farmacia; farmaceutico; farmaceutica; dispensacao; crf; balconista de farmacia | Vigilância sanitária
Fisioterapia | fisioterapia; fisioterapeuta; crefito; reabilitacao; pilates |
Nutrição | nutricao; nutricionista; crn; uan; avaliacao nutricional | Boas práticas de manipulação
Psicologia | psicologia; psicologo; psicologa; crp; avaliacao psicologica | Recrutamento e seleção
Odontologia | odontologia; dentista; !CRO-; auxiliar de saude bucal; asb; tsb |
Análises clínicas | analises clinicas; laboratorio; coleta de sangue; biomedico; biomedica; biomedicina; hemograma | Vigilância sanitária
Prontuário eletrônico | prontuario eletronico; ~tasy; ~mv soul; ~soul mv; ~philips tasy; prontuario | Recepção
Faturamento hospitalar | faturamento hospitalar; tiss; tuss; glosa; glosas; convenios medicos; autorizacao de guias | Faturamento
Vigilância sanitária | vigilancia sanitaria; anvisa; rdc; biosseguranca | Gestão da qualidade
SUS e saúde pública | sus; saude publica; ubs; estrategia saude da familia; agente comunitario; epidemiologia | Cuidados com pacientes
Educação física | educacao fisica; personal trainer; cref; musculacao; instrutor de academia |
Veterinária | veterinaria; veterinario; crmv; banho e tosa; pet shop |
Estética | estetica; esteticista; manicure; cabeleireiro; cabeleireira; barbeiro; maquiagem; depilacao | Atendimento ao cliente
` },
  educacao: { nome: 'Educação', itens: `
Docência | docencia; professor; professora; lecionar; sala de aula; aulas; magisterio | Planejamento pedagógico
Planejamento pedagógico | planejamento pedagogico; plano de aula; planos de aula; bncc; projeto pedagogico; coordenacao pedagogica; pedagogia; pedagogo; pedagoga | Docência
Educação infantil | educacao infantil; bercario; creche; alfabetizacao; ensino fundamental | Docência
Educação inclusiva | educacao inclusiva; educacao especial; aee; libras; mediador escolar | Educação infantil
EAD | ead; ensino a distancia; moodle; design instrucional; google classroom; e-learning; tutoria | Treinamento e desenvolvimento
Secretaria escolar | secretaria escolar; secretaria academica; historico escolar; matriculas | Rotinas administrativas
` },
  administrativo: { nome: 'Administrativo e secretariado', itens: `
Rotinas administrativas | rotinas administrativas; rotina administrativa; auxiliar administrativo; assistente administrativo; assistente administrativa; apoio administrativo; backoffice; back office; processos administrativos | Organização de documentos
Organização de documentos | organizacao de documentos; arquivo; arquivamento; gestao de documentos; digitalizacao; controle de documentos; protocolo | Rotinas administrativas
Recepção | recepcao; recepcionista; agendamento; atendimento telefonico; telefonista; pabx | Atendimento ao cliente; Rotinas administrativas
Secretariado | secretariado; secretaria executiva; assistente executiva; assistente executivo; gestao de agenda; agenda de diretoria; organizacao de viagens; atas | Rotinas administrativas; Recepção
Pacote Office | pacote office; ms office; microsoft office; office 365; microsoft 365; word; powerpoint; outlook; informatica; informatica basica; google workspace; g suite | Excel
Excel | excel; planilhas; planilha; google sheets; planilhas eletronicas | Pacote Office; Excel avançado
Excel avançado | excel avancado; tabela dinamica; tabelas dinamicas; procv; vba; macros; excel intermediario | Excel; Power BI
SAP | sap; sap erp; s/4hana; sap fico; sap mm; sap sd | ERP
ERP | erp; ~totvs; ~protheus; ~oracle erp; ~netsuite; ~omie; ~bling; ~conta azul; senior sistemas; ~sankhya; sistemas de gestao; ~datasul; sistema integrado | SAP
Digitação | digitacao; digitador; digitadora; entrada de dados; data entry | Rotinas administrativas
` },
  hospitalidade: { nome: 'Alimentação, hotelaria e serviços', itens: `
Cozinha | cozinha; cozinheiro; cozinheira; auxiliar de cozinha; chef; gastronomia; confeitaria; confeiteiro; padeiro; pizzaiolo; preparo de alimentos | Boas práticas de manipulação
Boas práticas de manipulação | manipulacao de alimentos; boas praticas de manipulacao; higiene alimentar; seguranca alimentar; seguranca dos alimentos | Cozinha
Garçom e salão | garcom; garconete; atendimento em salao; salao de restaurante; cumim; maitre | Atendimento ao cliente
Bar e bebidas | bartender; barman; barista; drinks; coquetelaria; sommelier | Garçom e salão
Hotelaria | hotelaria; hotel; reservas; check-in; hospedagem; governanca hoteleira; camareira; hospitalidade | Recepção
Turismo | turismo; agencia de viagens; emissao de passagens; amadeus; guia de turismo | Hotelaria; Vendas
Limpeza | limpeza; higienizacao; servicos gerais; auxiliar de limpeza; faxina; asseio | Manutenção predial
Vigilância e portaria | vigilante; vigilancia patrimonial; portaria; porteiro; controle de acesso; curso de vigilante; cftv; seguranca patrimonial | Recepção
` },
  gestao: { nome: 'Gestão, produto e projetos', itens: `
Gestão de projetos | gestao de projetos; gerenciamento de projetos; gerente de projetos; project manager; pmo; coordenacao de projetos; cronograma; cronogramas | Metodologias ágeis; MS Project
Metodologias ágeis | metodologias ageis; metodologia agil; agil; agile; scrum; kanban board; sprint; sprints; scrum master; safe | Gestão de projetos; Jira
PMP | pmp; capm; pmi; pmbok; prince2 | Gestão de projetos
MS Project | ~ms project; ~microsoft project; ~primavera p6 | Gestão de projetos
Jira | ~jira; ~trello; ~asana; ~monday; ~confluence; ~notion; ~clickup; ~azure boards | Metodologias ágeis
Gestão de produto | product manager; product owner; gestao de produto; gestao de produtos; roadmap; backlog; discovery; product discovery; user stories; historias de usuario; !PO; !PM | Metodologias ágeis; UX Design
Gestão de pessoas | gestao de pessoas; gestao de equipe; gestao de equipes; lideranca de equipe; lideranca de equipes; lideranca de pessoas; liderar equipe; liderar equipes; gestao de times; lideranca de times; supervisao de equipe; people management; coordenacao de equipe; gestor de equipe; liderei; liderando | Liderança
Planejamento estratégico | planejamento estrategico; estrategia; estrategico; bsc; swot; business plan; plano de negocios | Indicadores (KPIs)
Gestão da mudança | gestao da mudanca; gestao de mudancas; change management | Gestão de projetos
Levantamento de requisitos | levantamento de requisitos; analise de requisitos; analista de negocios; business analyst; requisitos funcionais | Gestão de produto
Gestão de stakeholders | stakeholders; stakeholder; partes interessadas; relacionamento com areas | Comunicação
Gestão de orçamento | gestao de orcamento; gestao de budget; controle orcamentario; p&l | FP&A
Empreendedorismo | empreendedor; empreendedora; fundador; fundadora; socio; socia; empreendedorismo | Planejamento estratégico
` },
};

/* Comportamentais: pesam pouco na nota, mas viram dicas e perguntas */
export const COMPORTAMENTAIS = `
Comunicação | comunicacao; comunicativo; comunicativa; comunicar; apresentacoes; oratoria; boa escrita |
Trabalho em equipe | trabalho em equipe; trabalhar em equipe; colaborativo; colaborativa; colaboracao; espirito de equipe; equipes multidisciplinares; equipe multidisciplinar; times multidisciplinares |
Liderança | lideranca; lider; liderar; lideranca inspiradora; mentoria; mentor; mentora |
Organização | organizacao; organizado; organizada; gestao do tempo; priorizacao; administracao do tempo |
Proatividade | proatividade; proativo; proativa; iniciativa; senso de dono; autonomia; ownership; autogerenciavel |
Resolução de problemas | resolucao de problemas; solucao de problemas; problem solving; resolver problemas; perfil resolutivo |
Pensamento analítico | analitico; analitica; pensamento critico; raciocinio logico; capacidade analitica; perfil analitico |
Adaptabilidade | adaptabilidade; flexibilidade; flexivel; resiliencia; resiliente; ambiente dinamico; adaptacao |
Criatividade | criatividade; criativo; criativa; inovacao; inovador; inovadora |
Atenção a detalhes | atencao a detalhes; atencao aos detalhes; detalhista; precisao; minucioso; minuciosa; perfeccionismo |
Empatia | empatia; empatico; empatica; escuta ativa; bom relacionamento interpessoal; relacionamento interpessoal; cordialidade; inteligencia emocional |
Foco em resultados | foco em resultados; orientacao a resultados; orientado a resultados; orientada a resultados; foco em resultado; data driven; orientado a dados |
Trabalho sob pressão | sob pressao; prazos curtos; ritmo acelerado; alta demanda |
Vontade de aprender | vontade de aprender; aprendizado continuo; curiosidade; curioso; curiosa; aprendizado rapido; interesse em aprender; autodidata |
`;

/* Nomes diferentes da mesma ferramenta */
export const EQUIVALENTES = { 'facebook ads': 'meta ads', 'google adwords': 'google ads', 'protheus': 'totvs', 'powerapps': 'power apps', 'corel draw': 'coreldraw', 'microsoft project': 'ms project', 'philips tasy': 'tasy', 'soul mv': 'mv soul' };

/* Quem tem a primeira, tem também as outras */
export const IMPLICA = {
  'PostgreSQL': ['SQL'], 'MySQL': ['SQL'], 'SQL Server': ['SQL'], 'Oracle Database': ['SQL'], 'BigQuery': ['SQL'],
  'React': ['JavaScript'], 'Vue.js': ['JavaScript'], 'Angular': ['TypeScript', 'JavaScript'], 'Node.js': ['JavaScript'], 'TypeScript': ['JavaScript'],
  'Next.js': ['React', 'JavaScript'], 'Nuxt': ['Vue.js', 'JavaScript'], 'React Native': ['JavaScript'], 'Spring': ['Java'], 'Laravel': ['PHP'], 'Django': ['Python'], 'Pandas': ['Python'],
  'Tailwind CSS': ['CSS'], 'Bootstrap': ['CSS'], 'Kubernetes': ['Docker'], 'Deep learning': ['Machine learning'],
  'Power BI': ['Dashboards e relatórios'], 'Tableau': ['Dashboards e relatórios'], 'Looker': ['Dashboards e relatórios'],
  'Excel avançado': ['Excel', 'Pacote Office'], 'Excel': ['Pacote Office'], 'SAP': ['ERP'],
  'Tráfego pago': ['Marketing digital'], 'SEO': ['Marketing digital'], 'Redes sociais': ['Marketing digital'], 'E-mail marketing': ['Marketing digital'], 'Growth': ['Marketing digital'],
  'Vendas B2B': ['Vendas'], 'Vendas B2C': ['Vendas'], 'Inside sales': ['Vendas'], 'Representação comercial': ['Vendas'], 'Prospecção': ['Vendas'],
  'Operação de caixa': ['Atendimento ao cliente'], 'Garçom e salão': ['Atendimento ao cliente'], 'Recepção': ['Atendimento ao cliente'], 'Sucesso do cliente': ['Atendimento ao cliente'],
  'UTI e emergência': ['Cuidados com pacientes'], 'Enfermagem': ['Cuidados com pacientes'], 'COREN': ['Enfermagem'],
  'CNH C, D ou E': ['CNH B'], 'Gestão de pessoas': ['Liderança'], 'PMP': ['Gestão de projetos'], 'WMS': ['Controle de estoque'], 'Six Sigma': ['Melhoria contínua'], 'Lean Manufacturing': ['Melhoria contínua'],
};

/* ---------- 2. IDIOMAS, FORMAÇÃO E SENIORIDADE ---------- */
export const IDIOMAS = {
  'Inglês': ['ingles', 'english'], 'Espanhol': ['espanhol', 'spanish', 'castelhano'],
  'Francês': ['frances', 'french'], 'Alemão': ['alemao', 'german'], 'Italiano': ['italiano', 'italian'],
  'Mandarim': ['mandarim', 'chines'], 'Japonês': ['japones', 'japanese'],
};
export const NIVEIS_IDIOMA = [
  { nivel: 4, nome: 'fluente', termos: ['fluente', 'fluencia', 'nativo', 'nativa', 'bilingue', 'c1', 'c2', 'fluent', 'native', 'full professional', 'proficiencia', 'proficiente'] },
  { nivel: 3, nome: 'avançado', termos: ['avancado', 'b2', 'advanced', 'professional working'] },
  { nivel: 2, nome: 'intermediário', termos: ['intermediario', 'b1', 'intermediate', 'limited working', 'tecnico', 'leitura'] },
  { nivel: 1, nome: 'básico', termos: ['basico', 'a1', 'a2', 'basic', 'elementary', 'elementar', 'iniciante'] },
];
export const FORMACAO = [
  { nivel: 8, nome: 'Doutorado', termos: ['doutorado', 'doutor em', 'doutora em', 'phd', 'ph.d'] },
  { nivel: 7, nome: 'Mestrado', termos: ['mestrado', 'mestre em', 'mestra em', 'msc', 'master of'] },
  { nivel: 6, nome: 'Pós-graduação ou MBA', termos: ['pos-graduacao', 'pos graduacao', 'pos-graduado', 'pos-graduada', 'especializacao em', 'mba', 'lato sensu'] },
  { nivel: 5, nome: 'Ensino superior', termos: ['ensino superior', 'superior completo', 'graduacao', 'graduado', 'graduada', 'bacharel', 'bacharelado', 'licenciatura', 'tecnologo', 'formacao superior', 'formacao em', 'formado em', 'formada em', 'nivel superior', 'curso superior', 'bachelor', 'faculdade de'] },
  { nivel: 4, nome: 'Superior em andamento', termos: ['superior cursando', 'superior incompleto', 'superior em andamento', 'graduacao em andamento', 'cursando ensino superior', 'cursando superior', 'cursando graduacao', 'estudante de', 'estudantes de', 'cursando'] },
  { nivel: 3, nome: 'Curso técnico', termos: ['curso tecnico', 'ensino tecnico', 'tecnico em', 'tecnico completo', 'formacao tecnica', 'nivel tecnico', 'senai', 'etec'] },
  { nivel: 2, nome: 'Ensino médio', termos: ['ensino medio', 'segundo grau', '2o grau', 'medio completo', 'nivel medio'] },
  { nivel: 1, nome: 'Ensino fundamental', termos: ['ensino fundamental completo', 'fundamental completo', 'fundamental incompleto', 'primeiro grau'] },
];
/* anos = faixa de experiência que o mercado costuma esperar quando a vaga não diz */
export const SENIORIDADE = [
  { nivel: 0, nome: 'Estágio ou aprendiz', anos: 0, termos: ['estagio', 'estagiario', 'estagiaria', 'jovem aprendiz', 'trainee', 'intern'] },
  { nivel: 1, nome: 'Júnior ou assistente', anos: 1, termos: ['junior', 'jr', 'jr.', 'assistente', 'auxiliar', 'entry level'] },
  { nivel: 2, nome: 'Pleno', anos: 3, termos: ['pleno', 'pl', 'pl.', 'mid-level'] },
  { nivel: 3, nome: 'Sênior ou especialista', anos: 5, termos: ['senior', 'sr', 'sr.', 'especialista', 'staff', 'tech lead'] },
  { nivel: 4, nome: 'Coordenação ou gestão', anos: 6, termos: ['coordenador', 'coordenadora', 'supervisor', 'supervisora', 'gerente', 'head', 'manager'] },
  { nivel: 5, nome: 'Direção', anos: 10, termos: ['diretor', 'diretora', 'director', 'ceo', 'cto', 'cfo', 'vice-presidente'] },
];

/* ---------- 3. COMO LER O ANÚNCIO DA VAGA ---------- */
/* peso: quanto cada pedido daquela parte do anúncio vale na nota */
export const SECOES_VAGA = [
  { tipo: 'desejavel', peso: 0.35, termos: ['diferenciais', 'diferencial', 'desejavel', 'desejaveis', 'requisitos desejaveis', 'sera um diferencial', 'sera um plus', 'nice to have', 'e um plus', 'preferencialmente', 'conhecimentos desejaveis', 'pontos extras', 'voce se destaca se'] },
  { tipo: 'beneficios', peso: 0, termos: ['beneficios', 'o que oferecemos', 'oferecemos', 'nossos beneficios', 'remuneracao e beneficios', 'vantagens', 'what we offer', 'por que trabalhar', 'salario', 'etapas do processo', 'processo seletivo', 'etapas', 'informacoes adicionais', 'local de trabalho', 'horario de trabalho', 'horario', 'como se candidatar'] },
  { tipo: 'empresa', peso: 0, termos: ['sobre nos', 'sobre a empresa', 'quem somos', 'about us', 'nossa historia', 'conheca a', 'nossa cultura', 'nosso proposito', 'descricao da empresa'] },
  { tipo: 'atividades', peso: 0.6, termos: ['responsabilidades', 'atividades', 'atribuicoes', 'o que voce vai fazer', 'responsabilidades e atribuicoes', 'principais atividades', 'seu dia a dia', 'dia a dia', 'desafios', 'principais responsabilidades', 'responsibilities', 'suas responsabilidades', 'missao do cargo', 'descricao da vaga', 'sobre a vaga', 'descricao do cargo', 'como sera o seu dia'] },
  { tipo: 'requisitos', peso: 1, termos: ['requisitos', 'requisitos e qualificacoes', 'qualificacoes', 'o que esperamos', 'o que buscamos', 'pre-requisitos', 'pre requisitos', 'exigencias', 'requirements', 'o que voce precisa', 'o que precisamos', 'perfil desejado', 'requisitos obrigatorios', 'conhecimentos necessarios', 'habilidades', 'competencias', 'qualifications', 'para isso voce precisa', 'formacao', 'experiencia', 'conhecimentos', 'perfil', 'o que e necessario', 'conhecimentos tecnicos'] },
];
export const MARCA_OBRIGATORIO = ['obrigatorio', 'obrigatoria', 'indispensavel', 'imprescindivel', 'necessario', 'necessaria', 'essencial', 'exigido', 'exigida', 'mandatory', 'must have'];
export const MARCA_DESEJAVEL = ['desejavel', 'diferencial', 'plus', 'preferencialmente', 'preferencial', 'nice to have', 'sera um diferencial', 'valorizado', 'valorizada'];

/* ---------- 4. PESOS DA NOTA ---------- */
/* O que a vaga não pede sai da conta e o peso é redistribuído entre o resto. */
export const PESOS = { tecnicas: 54, atividades: 12, experiencia: 12, formacao: 10, idiomas: 8, comportamentais: 4 };
export const NOMES_PESOS = { tecnicas: 'Conhecimentos pedidos', atividades: 'Atividades do dia a dia', experiencia: 'Tempo de experiência', formacao: 'Formação', idiomas: 'Idiomas', comportamentais: 'Perfil comportamental' };
export const FAIXAS = [
  { min: 80, titulo: 'Muito compatível', texto: 'Seu currículo atende quase tudo o que a vaga pede. Faça os ajustes finos e se candidate.' },
  { min: 62, titulo: 'Compatível', texto: 'Você atende boa parte do que a vaga pede. Vale se candidatar depois dos ajustes abaixo.' },
  { min: 42, titulo: 'Parcialmente compatível', texto: 'Há pontos em comum, mas faltam itens importantes. Confira se você tem algum deles e não escreveu.' },
  { min: 0, titulo: 'Pouco compatível', texto: 'O currículo, como está, não mostra a maior parte do que a vaga pede. Se você tem essa experiência, ela precisa aparecer no texto.' },
];
export const LIMITES = {
  tetoFaltandoMetadeObrigatorios: 58, // nota máxima se faltar mais da metade dos conhecimentos obrigatórios
  valorParecido: 0.4,                 // quanto vale ter algo parecido com o que foi pedido
  minimoCriterios: 3,                 // abaixo disso a análise avisa que é pouco confiável
};

/* ---------- 5. REGRAS PARA AVALIAR O CURRÍCULO ---------- */
export const SECOES_CURRICULO = [
  { id: 'resumo', nome: 'Resumo profissional', termos: ['resumo', 'resumo profissional', 'sobre mim', 'sobre', 'perfil', 'perfil profissional', 'summary', 'qualificacoes', 'resumo de qualificacoes'] },
  { id: 'experiencia', nome: 'Experiência profissional', termos: ['experiencia', 'experiencias', 'experiencia profissional', 'experiencias profissionais', 'historico profissional', 'experience', 'trajetoria profissional'] },
  { id: 'formacao', nome: 'Formação', termos: ['formacao', 'formacao academica', 'educacao', 'escolaridade', 'education', 'historico academico'] },
  { id: 'competencias', nome: 'Competências', termos: ['competencias', 'habilidades', 'conhecimentos', 'skills', 'principais competencias', 'conhecimentos tecnicos', 'habilidades tecnicas', 'ferramentas', 'top skills', 'competencias tecnicas', 'habilidades e competencias'] },
  { id: 'outros', nome: 'Outros', termos: ['idiomas', 'languages', 'cursos', 'certificacoes', 'certifications', 'cursos e certificacoes', 'certificados', 'projetos', 'voluntariado', 'objetivo', 'contato', 'informacoes adicionais', 'atividades complementares', 'cursos complementares'] },
];
export const CLICHES = {
  'proativo': 'Conte uma vez em que você agiu antes de alguém pedir.', 'proativa': 'Conte uma vez em que você agiu antes de alguém pedir.',
  'dinamico': 'Troque por um exemplo de função que acumulou ou mudança que enfrentou.', 'dinamica': 'Troque por um exemplo de função que acumulou ou mudança que enfrentou.',
  'perfeccionista': 'Recrutadores leem como resposta pronta. Corte.', 'esforcado': 'Mostre o resultado do esforço, não o adjetivo.', 'esforcada': 'Mostre o resultado do esforço, não o adjetivo.',
  'dedicado': 'Mostre o resultado, não o adjetivo.', 'dedicada': 'Mostre o resultado, não o adjetivo.',
  'facilidade de aprendizado': 'Cite algo que aprendeu sozinho e usou no trabalho.', 'facil aprendizado': 'Cite algo que aprendeu sozinho e usou no trabalho.',
  'em busca de novos desafios': 'Diga qual cargo você quer e o que entrega nele.', 'busco uma oportunidade': 'Diga o que você entrega, não o que procura.',
  'crescer junto com a empresa': 'Diga o que você entrega para a empresa.', 'crescimento profissional': 'Diga o que você entrega para a empresa.',
  'pontual': 'É o mínimo esperado. Use o espaço para um resultado.', 'boa comunicacao': 'Mostre: com quem você falava, sobre o quê, com que resultado.',
};
export const VERBOS_FRACOS = {
  'responsavel por': 'Coordenei, Executei ou Cuidei de', 'responsavel pela': 'Coordenei, Executei ou Cuidei de', 'responsavel pelo': 'Coordenei, Executei ou Cuidei de',
  'ajudei': 'Contribuí para, Apoiei', 'auxiliei': 'Apoiei, Viabilizei', 'auxilio': 'Apoio, Viabilizo', 'auxiliar na': 'Apoiei, Executei', 'auxiliar no': 'Apoiei, Executei',
  'participei': 'Desenvolvi, Conduzi, Entreguei (o que foi a sua parte)', 'participacao em': 'Desenvolvi, Conduzi, Entreguei (o que foi a sua parte)',
  'trabalhei com': 'Operei, Implementei, Administrei', 'fazia': 'Executei, Produzi', 'fiz': 'Executei, Produzi, Criei', 'atuei com': 'Conduzi, Operei, Implementei', 'atuacao em': 'Conduzi, Operei, Implementei',
};
export const DADOS_DESNECESSARIOS = [
  { re: /\bcpf\b|\d{3}\.\d{3}\.\d{3}-\d{2}/i, nome: 'CPF' }, { re: /\brg\b\s*[:n\d]/i, nome: 'RG' },
  { re: /estado civil|\bcasad[oa]\b|\bsolteir[oa]\b|\bdivorciad[oa]\b/i, nome: 'estado civil' }, { re: /\bfilhos?\s*:/i, nome: 'filhos' },
  { re: /nome d[ao] (pai|m[ãa]e)|filia[çc][ãa]o\s*:/i, nome: 'nome dos pais' }, { re: /carteira de trabalho|\bctps\b/i, nome: 'carteira de trabalho' },
  { re: /pretens[ãa]o salarial/i, nome: 'pretensão salarial (só informe se a vaga pedir)' }, { re: /religi[ãa]o\s*:/i, nome: 'religião' },
];

/* ---------- 6. ENTREVISTA ---------- */
export const PERGUNTAS_GERAIS = [
  { p: 'Fale sobre você.', d: 'Até 90 segundos: o que você faz hoje, a experiência que mais se parece com a vaga e por que quer este cargo. Não conte a vida toda.' },
  { p: 'Por que você quer trabalhar aqui?', d: 'Cite algo concreto da empresa (produto, cliente, notícia recente) e ligue a algo que você já fez.' },
  { p: 'Por que saiu ou quer sair do emprego atual?', d: 'Fale do que você busca, não do que deu errado. Nunca critique o chefe anterior.' },
  { p: 'Qual a sua pretensão salarial?', d: 'Pesquise a faixa do cargo na sua cidade antes. Responda com uma faixa e diga que considera o pacote completo.' },
];
export const PERGUNTAS_SENIORIDADE = {
  0: [{ p: 'O que você já fez, mesmo fora do trabalho, que mostra que daria conta desta vaga?', d: 'Vale projeto de curso, trabalho voluntário, negócio da família. Descreva a sua parte e o resultado.' }],
  1: [{ p: 'Conte uma tarefa que você não sabia fazer e teve que aprender rápido.', d: 'Diga como aprendeu, quanto tempo levou e o que entregou.' }],
  2: [{ p: 'Conte um projeto que você tocou do começo ao fim com pouca supervisão.', d: 'Mostre as decisões que foram suas e o resultado em número.' }],
  3: [{ p: 'Qual foi a decisão técnica ou de negócio mais difícil que você tomou?', d: 'Explique as opções, por que escolheu uma e o que faria diferente hoje.' }, { p: 'Como você ajuda pessoas menos experientes a crescer?', d: 'Dê o exemplo de uma pessoa: como ela estava, o que você fez, onde ela chegou.' }],
  4: [{ p: 'Conte sobre alguém da equipe que não estava entregando. O que você fez?', d: 'Mostre conversa, plano, prazo e desfecho. Evite expor nomes.' }, { p: 'Como você define prioridades quando tudo é urgente?', d: 'Descreva o critério que usa e um caso em que precisou dizer não.' }],
  5: [{ p: 'Que resultado do negócio mudou por sua causa?', d: 'Traga o número de antes e o de depois, e o que dependeu da sua decisão.' }],
};
/* {x} vira o nome da competência */
export const PERGUNTAS_TECNICAS = {
  desenvolvimento: ['Conte um problema difícil que você resolveu usando {x}.', 'Como você garante a qualidade do que entrega em {x}?'],
  dados: ['Que decisão da empresa mudou por causa de uma análise sua com {x}?', 'Como você confere se os dados estão certos ao usar {x}?'],
  infraestrutura: ['Conte um incidente envolvendo {x}: como descobriu, resolveu e evitou que voltasse?', 'Como você já usou {x} em produção?'],
  design: ['Mostre um trabalho com {x}: qual era o problema e por que essa solução?', 'Como você lida com críticas ao seu trabalho de {x}?'],
  marketing: ['Conte uma campanha ou ação com {x}: meta, investimento e resultado.', 'O que você faz quando os números de {x} caem?'],
  vendas: ['Conte uma venda ou atendimento difícil envolvendo {x} e como terminou.', 'Quais eram suas metas em {x} e quanto você atingiu?'],
  financas: ['Descreva a sua rotina de {x}: volume, prazos e sistema usado.', 'Conte um erro que você encontrou em {x} e como corrigiu.'],
  rh: ['Conte um caso delicado em {x} e como você conduziu.', 'Que indicador de {x} você melhorou?'],
  juridico: ['Conte um caso complexo de {x} em que você atuou, sem expor o cliente.', 'Como você se mantém atualizado em {x}?'],
  operacoes: ['Que perda, atraso ou custo você reduziu em {x}?', 'Como você organiza o dia quando {x} tem um imprevisto?'],
  engenharia: ['Conte uma situação de risco ou falha em {x} e o que você fez.', 'Em que projeto você usou {x} e qual foi a sua parte?'],
  saude: ['Conte uma situação crítica em {x} e como você agiu.', 'Que protocolo você segue em {x} para evitar erros?'],
  educacao: ['Conte sobre um aluno com dificuldade e como {x} ajudou.', 'Como você avalia se deu certo o seu trabalho de {x}?'],
  administrativo: ['Descreva a sua rotina com {x}: volume, prazos e ferramentas.', 'Que melhoria você fez em {x}?'],
  hospitalidade: ['Conte um dia de movimento forte em {x} e como você deu conta.', 'Como você lidou com um cliente insatisfeito em {x}?'],
  gestao: ['Conte um projeto com {x} que atrasou ou deu errado. O que você fez?', 'Como você mede sucesso em {x}?'],
};
export const PERGUNTAS_COMPORTAMENTAIS = {
  'Comunicação': 'Conte uma vez em que você precisou explicar algo complicado para alguém de outra área.',
  'Trabalho em equipe': 'Conte um conflito com um colega e como vocês resolveram.',
  'Liderança': 'Conte uma vez em que você conduziu um grupo sem ser o chefe.',
  'Organização': 'Como você organiza a semana quando tem várias entregas no mesmo prazo?',
  'Proatividade': 'Conte uma melhoria que você fez sem ninguém pedir.',
  'Resolução de problemas': 'Conte o problema mais difícil que você resolveu no último ano.',
  'Pensamento analítico': 'Conte uma decisão que você tomou com base em dados.',
  'Adaptabilidade': 'Conte uma mudança repentina no trabalho e como você reagiu.',
  'Criatividade': 'Conte uma ideia sua que saiu do papel.',
  'Atenção a detalhes': 'Conte um erro que você pegou antes que virasse problema.',
  'Empatia': 'Conte um atendimento difícil em que entender o outro lado mudou o resultado.',
  'Foco em resultados': 'Qual resultado seu dos últimos anos dá mais orgulho? Quanto foi, em número?',
  'Trabalho sob pressão': 'Conte um prazo quase impossível e o que você fez.',
  'Vontade de aprender': 'O que você aprendeu por conta própria nos últimos seis meses?',
};
export const PERGUNTAS_PARA_FAZER = [
  'O que a pessoa nesta vaga precisa ter entregado depois de 90 dias?', 'Como é a equipe e com quem eu falaria todos os dias?',
  'Qual é o maior problema que vocês esperam que esta vaga resolva?', 'Quais são as próximas etapas e quando devo ter um retorno?',
];

/* ---------- 7. EXEMPLO (fictício) ---------- */
export const EXEMPLO = {
curriculo: `Marina Lopes
Campinas, SP | (19) 90000-0000 | marina.lopes@exemplo.com

Resumo
Profissional proativa de marketing, com experiência em redes sociais e conteúdo, em busca de novos desafios.

Experiência profissional
Assistente de Marketing, Casa Verde Decoração
mar/2023 - atual
- Responsável por redes sociais e calendário editorial da marca
- Criei campanhas no Meta Ads com orçamento de R$ 4 mil por mês, reduzindo o custo por lead em 22%
- Produção de relatórios mensais em planilhas para a gerência
- Participei do lançamento da loja virtual em Shopify

Auxiliar de Comunicação, Colégio Horizonte
jan/2021 - fev/2023
- Atendimento a pais e alunos pelo WhatsApp e telefone
- Criação de artes no Canva e textos para newsletter
- Auxiliei na organização de eventos da escola

Formação
Bacharelado em Publicidade e Propaganda, PUC-Campinas, 2018 - 2021

Competências
Canva, Meta Ads, Excel, Shopify, produção de conteúdo, trabalho em equipe

Idiomas
Inglês intermediário`,
vaga: `Analista de Marketing Digital Pleno

Sobre a empresa
Somos uma rede de lojas de móveis com venda online para todo o Brasil.

Responsabilidades
- Planejar e otimizar campanhas de mídia paga no Google Ads e Meta Ads
- Acompanhar indicadores e montar dashboards de resultado
- Produzir conteúdo para redes sociais e e-mail marketing
- Trabalhar com o time de e-commerce no aumento da conversão

Requisitos
- Ensino superior completo em Marketing, Publicidade ou áreas afins
- Mínimo de 3 anos de experiência com marketing digital
- Experiência com Google Ads e Meta Ads
- Domínio de Google Analytics (GA4)
- Conhecimento em SEO
- Excel avançado
- Boa comunicação e perfil analítico

Diferenciais
- Experiência com RD Station ou HubSpot
- Power BI
- Inglês avançado

Benefícios
- Vale-refeição, plano de saúde e gympass`,
};
