export type Lang = 'pt' | 'en';
export type L<T> = Record<Lang, T>;

export const GH = 'https://github.com/Arthur21-star/';
export const EMAIL = 'arthursoaresbale@gmail.com';
export const WHATS = 'https://wa.me/5522997020593';
export const LINKEDIN = 'https://linkedin.com/in/softwarearthur';

export const ui = {
  pt: {
    nav: ['Home', 'Sobre', 'Competências', 'Projetos', 'Contato'],
    hello: 'Olá, eu sou',
    role: 'Software Engineer | Desenvolvedor Full Stack',
    tagline: 'Desenvolvimento full stack, APIs REST e integração de sistemas. Em busca de estágio ou posição júnior em desenvolvimento de software.',
    ctaProjects: 'Ver projetos', ctaAbout: 'Sobre mim', scroll: 'Role para explorar',
    simple: 'Modo simples', scene: 'Cena 3D',
    aboutTitle: 'Sobre Mim',
    badge: 'Estudante do 6º período',
    typed: ['Software Engineer', 'Desenvolvedor Full Stack', 'APIs REST com Spring Boot'],
    about:
      'Estudante do 6º período de Engenharia de Software na Universidade de Vassouras (2024–2027), em Vassouras - RJ. Busco estágio ou posição júnior em desenvolvimento de software, com ênfase em desenvolvimento full stack, APIs REST e integração de sistemas.',
    eduTitle: 'Formação',
    edu: 'Bacharelado em Engenharia de Software · Universidade de Vassouras · 2024–2027 (previsão de formatura em 2027)',
    coursesTitle: 'Disciplinas de destaque',
    courses: ['Laboratório de Programação Full Stack', 'Padrões de Projeto', 'Banco de Dados'],
    english: 'Inglês intermediário para documentação técnica, escrita acadêmica e conversação.',
    stats: [
      { v: '6º', l: 'período de Engenharia de Software' },
      { v: '16', l: 'padrões GoF implementados' },
      { v: '6', l: 'projetos em destaque' },
      { v: '2027', l: 'formatura prevista' },
    ],
    cv: 'Baixar currículo',
    skillsTitle: 'Minhas Competências', projectsTitle: 'Meus Projetos', projectsSub: 'Toque em um projeto para ver stack, descrição e arquitetura',
    contactTitle: 'Contato',
    all: 'Todas', arch: 'Arquitetura', close: 'Fechar', code: 'Código', demo: 'Demonstração',
    mail: 'E-mail', copy: 'Copiar e-mail', copied: 'E-mail copiado', loc: 'Localização',
    talk: 'Fale comigo!', rights: 'Todos os direitos reservados.', menuContact: 'Contato',
  },
  en: {
    nav: ['Home', 'About', 'Skills', 'Projects', 'Contact'],
    hello: 'Hi, I am',
    role: 'Software Engineer | Full Stack Developer',
    tagline: 'Full stack development, REST APIs and systems integration. Looking for an internship or junior position in software development.',
    ctaProjects: 'See projects', ctaAbout: 'About me', scroll: 'Scroll to explore',
    simple: 'Simple mode', scene: '3D scene',
    aboutTitle: 'About Me',
    badge: '6th-semester student',
    typed: ['Software Engineer', 'Full Stack Developer', 'REST APIs with Spring Boot'],
    about:
      'Sixth-semester Software Engineering student at Universidade de Vassouras (2024–2027), based in Vassouras, RJ, Brazil. I am looking for an internship or junior position in software development, focused on full stack development, REST APIs and systems integration.',
    eduTitle: 'Education',
    edu: 'Bachelor’s in Software Engineering · Universidade de Vassouras · 2024–2027 (expected graduation in 2027)',
    coursesTitle: 'Highlighted courses',
    courses: ['Full Stack Programming Lab', 'Design Patterns', 'Databases'],
    english: 'Intermediate English for technical documentation, academic writing and conversation.',
    stats: [
      { v: '6th', l: 'semester of Software Engineering' },
      { v: '16', l: 'GoF patterns implemented' },
      { v: '6', l: 'featured projects' },
      { v: '2027', l: 'expected graduation' },
    ],
    cv: 'Download résumé',
    skillsTitle: 'My Skills', projectsTitle: 'My Projects', projectsSub: 'Tap a project to see its stack, description and architecture',
    contactTitle: 'Contact',
    all: 'All', arch: 'Architecture', close: 'Close', code: 'Code', demo: 'Demo',
    mail: 'Email', copy: 'Copy email', copied: 'Email copied', loc: 'Location',
    talk: 'Talk to me!', rights: 'All rights reserved.', menuContact: 'Contact',
  },
} as const;

export const groups: { title: L<string>; ids: string[] }[] = [
  { title: { pt: 'Back-end e APIs', en: 'Back end and APIs' }, ids: ['spring-api', 'vasscommerce', 'treinos'] },
  { title: { pt: 'Arquitetura, dados e aplicações', en: 'Architecture, data and applications' }, ids: ['gof', 'calculadora', 'biblioteca'] },
];

export interface SkillGroup { key: string; label: L<string>; items: string[] }

export const skills: SkillGroup[] = [
  { key: 'lang', label: { pt: 'Linguagens', en: 'Languages' }, items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { key: 'back', label: { pt: 'Back-end e APIs', en: 'Back end and APIs' }, items: ['Spring Boot', 'Flask', 'Django', 'Django REST Framework', 'APIs RESTful', 'JSON', 'XML', 'CRUD'] },
  { key: 'front', label: { pt: 'Front-end', en: 'Front end' }, items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Design responsivo', 'Mobile First'] },
  { key: 'data', label: { pt: 'Dados', en: 'Data' }, items: ['MySQL', 'PostgreSQL', 'Bancos relacionais', 'Noções de NoSQL'] },
  { key: 'arq', label: { pt: 'Arquitetura e qualidade', en: 'Architecture and quality' }, items: ['Arquitetura em camadas (Controller/Service/Repository)', 'DTO', 'Bean Validation', '@ControllerAdvice', 'IoC/DI', 'SOLID', '16 padrões GoF', 'Testes automatizados', 'UML'] },
  { key: 'tool', label: { pt: 'Ferramentas', en: 'Tools' }, items: ['Git', 'GitHub', 'Docker', 'IntelliJ IDEA', 'Postman'] },
];

export interface Project {
  id: string; name: string; stack: string[];
  desc: L<string>; arch: L<string>;
  links: { kind: 'code' | 'demo' | 'text'; label?: string; href: string }[];
}

export const projects: Project[] = [
  {
    id: 'spring-api', name: 'API REST com Java e Spring Boot', stack: ['Java', 'Spring Boot', 'MySQL'],
    desc: {
      pt: 'Arquitetura em camadas (Controller, Service, Repository) com SOLID, DTOs separados para requisição e resposta, Bean Validation (@Valid, @NotBlank, @Size), erros padronizados com @ControllerAdvice, IoC/DI por construtor, @Primary, @Qualifier e @Profile, CRUD com MySQL e validação dos endpoints com Postman.',
      en: 'Layered architecture (Controller, Service, Repository) with SOLID, separate request and response DTOs, Bean Validation (@Valid, @NotBlank, @Size), standardized errors with @ControllerAdvice, constructor IoC/DI, @Primary, @Qualifier and @Profile, MySQL CRUD and endpoint validation with Postman.',
    },
    arch: { pt: 'Controller → Service → Repository → MySQL', en: 'Controller → Service → Repository → MySQL' },
    links: [],
  },
  {
    id: 'vasscommerce', name: 'Vasscommerce (API e Web)', stack: ['Java', 'JavaScript'],
    desc: { pt: 'API em Java e interface web em JavaScript, em dois repositórios.', en: 'Java API and JavaScript web interface, in two repositories.' },
    arch: { pt: 'API Java + interface web JavaScript', en: 'Java API + JavaScript web interface' },
    links: [
      { kind: 'text', label: 'API', href: GH + 'VasscommerceAPI' },
      { kind: 'text', label: 'Web', href: GH + 'vasscommerce-web' },
    ],
  },
  {
    id: 'treinos', name: 'Sistema de Gerenciamento de Treinos e Tarefas', stack: ['Python', 'Flask', 'JSON', 'SQL'],
    desc: {
      pt: 'Aplicação full stack com API RESTful consumida via JSON, separação entre front-end e back-end, autenticação, login, controle de acesso por usuário, CRUD de usuários, treinos e tarefas, persistência de dados e publicação web.',
      en: 'Full stack app with a RESTful API consumed via JSON, front end and back end separated, authentication, login, per-user access control, CRUD for users, workouts and tasks, data persistence and web deployment.',
    },
    arch: { pt: 'Front-end ⇄ API Flask (JSON) ⇄ SQL', en: 'Front end ⇄ Flask API (JSON) ⇄ SQL' },
    links: [{ kind: 'code', href: GH + 'Sistema-de-Gest-o-de-Treinos-' }],
  },
  {
    id: 'gof', name: 'Padrões de Projeto (GoF)', stack: ['Java', 'Testes automatizados', 'UML', 'GitHub'],
    desc: {
      pt: '16 padrões GoF em repositórios individuais, com testes automatizados e diagramas de classes UML. Criação: Singleton, Factory Method, Abstract Factory. Estruturais: Bridge, Decorator, Composite, Facade, Flyweight. Comportamentais: State, Observer, Strategy, Chain of Responsibility, Mediator, Template Method, Visitor, Iterator. Inclui a unificação de padrões de criação em um domínio acadêmico (Aluno, Histórico e Diploma).',
      en: '16 GoF patterns in individual repositories, with automated tests and UML class diagrams. Creational: Singleton, Factory Method, Abstract Factory. Structural: Bridge, Decorator, Composite, Facade, Flyweight. Behavioral: State, Observer, Strategy, Chain of Responsibility, Mediator, Template Method, Visitor, Iterator. Includes a unified creational-patterns exercise in an academic domain (Student, Transcript and Diploma).',
    },
    arch: { pt: 'Criação · Estruturais · Comportamentais', en: 'Creational · Structural · Behavioral' },
    links: [{ kind: 'code', href: GH.slice(0, -1) }],
  },
  {
    id: 'calculadora', name: 'Calculadora de Comprimento Equivalente de Tubulações Hidráulicas', stack: ['Python', 'Streamlit'],
    desc: {
      pt: 'Aplicação open-source para cálculo de comprimento equivalente (Fenômenos de Transporte), publicada online.',
      en: 'Open-source app that calculates equivalent pipe length (Transport Phenomena), published online.',
    },
    arch: { pt: 'Aplicação Streamlit', en: 'Streamlit app' },
    links: [
      { kind: 'code', href: GH + 'calculadora-comprimento-equivalente' },
      { kind: 'demo', href: 'https://calculadora-comprimento-equivalente.streamlit.app' },
    ],
  },
  {
    id: 'biblioteca', name: 'Sistema de Biblioteca Digital', stack: ['MySQL'],
    desc: {
      pt: 'Modelagem de banco relacional para acervo, usuários e empréstimos, com relacionamentos e consultas SQL.',
      en: 'Relational database model for catalog, users and loans, with relationships and SQL queries.',
    },
    arch: { pt: 'Acervo ↔ Usuários ↔ Empréstimos', en: 'Catalog ↔ Users ↔ Loans' },
    links: [],
  },
];
