import type { DatePeriod, ResumeData } from "../types/portfolio";

const monthNames = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

function parseMonth(value: string): { month: number; year: number } {
  const [month, year] = value.split("/").map(Number);
  if (!month || month < 1 || month > 12 || !year) {
    throw new Error(`Período inválido: ${value}. Use o formato MM/YYYY.`);
  }
  return { month, year };
}

function formatDuration(months: number): string {
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? "ano" : "anos"}`);
  if (remainingMonths) parts.push(`${remainingMonths} ${remainingMonths === 1 ? "mês" : "meses"}`);
  return parts.join(" e ") || "0 meses";
}

export function formatPeriod(period: DatePeriod, today = new Date()): string {
  const start = parseMonth(period.start);
  const end = period.end ? parseMonth(period.end) : {
    month: today.getMonth() + 1,
    year: today.getFullYear(),
  };
  const months = Math.max(1, (end.year * 12 + end.month) - (start.year * 12 + start.month) + 1);
  const startLabel = `${monthNames[start.month - 1]} de ${start.year}`;
  const endLabel = `${monthNames[end.month - 1]} de ${end.year}`;
  const range = period.end ? `${startLabel} até ${endLabel}` : startLabel;
  return `${range} (${formatDuration(months)})`;
}

export const resumeData: ResumeData = {
  name: "Sabrina Poderis",
  role: "Desenvolvedora Full Stack",
  address: "Santo André - SP (disponível para mudança para a região de Campinas)",
  contact: {
    github: "https://github.com/Sabrina-Poderis",
    email: "sabrina.poderis@gmail.com",
    linkedin: "https://www.linkedin.com/in/sabrina-poderis",
    website: "https://sabrina-poderis.github.io/portfolio",
  },
  summary: [
    "Desenvolvedora Full Stack com sólida experiência no ecossistema JavaScript/TypeScript, atuando com React, React Native e Node.js.",
    "Paixão pelo desenvolvimento frontend, com forte atuação em backend e mobile para entregar soluções completas e escaláveis.",
    "Perfil analítico e organizado, com foco na otimização de processos, documentação eficiente e criação de código limpo e sustentável.",
    "Comunicação clara e colaboração ativa com times multidisciplinares, facilitando a integração entre tecnologia e negócio.",
  ],
  experience: [
    {
      role: "Desenvolvedora Full Stack Plena", company: "ACT Digital (cliente: Globo)", companyUrl: "https://www.actdigital.com",
      period: { start: "05/2025", end: "11/2026" },
      summary: "Desenvolvi soluções para plataformas web, com foco em performance, acessibilidade e escalabilidade, utilizando React.js, TypeScript e Go.",
      bullets: [
        "Desenvolvi soluções nas plataformas de backstage dos produtos Globo (G1, GE e GShow).",
        "Atuei em uma equipe responsável por coletar e analisar comentários de matérias do G1, interpretando feedback do público e transformando esses dados em informações sobre percepções e sentimentos relacionados às notícias atráves de inteligência artificial e aprendizado de máquina.",
        "Participei da construção do zero de aplicações para um produto novo, utilizando tecnologias modernas, boas práticas e colaboração frequente com a equipe responsável pela ferramenta utilizada para gerar o frontend.",
        "Contribuí com a evolução da ferramenta de frontend da área por meio de feedbacks contínuos, participações em reuniões técnicas e apresentações sobre a experiência de uso e funcionalidades disponíveis.",
        "Passei a integrar uma equipe de suporte às ferramentas usadas pelos editores para distribuição de matérias nas redes sociais",
        "Implementei features performáticas e acessíveis em sistemas distribuídos, escaláveis e de alta disponibilidade, garantindo robustez e eficiência em ambientes de alta demanda.",
        "Utilizei e mantive testes unitários, de integração e end-to-end (E2E) para garantir a qualidade do software."
      ],
      skills: {
        Frontend: ["React.js", "TypeScript", "Material UI", "HTML", "CSS"],
        Backend: ["Node.js", "Go"],
        Infraestrutura: ["GCP", "Tsuru", "Gitlab", "Docker", "Git"],
        Metodologias: ["Agile", "Scrum"], 
        Ferramentas: ["Slack", "Jira", "Confluence", "Figma", "Copilot", "APM (Agent Package Manager)"],
      },
    },
    {
      role: "Desenvolvedora Full Stack Júnior", company: "ACT Digital (cliente: Albert Einstein)", companyUrl: "https://www.actdigital.com",
      period: { start: "04/2022", end: "03/2025" },
      summary: "Desenvolvi soluções para plataformas web e mobile com React.js, React Native e TypeScript, garantindo escalabilidade, qualidade de código e otimização de processos.",
      bullets: [
        "Liderei a manutenção e evolução de um site para exames genéticos personalizados, colaborando diretamente com POs e stakeholders para alinhar objetivos técnicos e de negócio.",
        "Implementei uma solução híbrida com React e Flutter no app Meu Einstein para evitar a recriação imediata das funcionalidades já existentes em Flutter.",
        "Mantive a compatibilidade entre as tecnologias e implementei feature flags para um rollout seguro, enquanto a longo prazo migração completa para React foi planejada devido ao maior custo e complexidade de manutenção da aplicação híbrida.",
        "Desenvolvi features estratégicas para a agenda médica, otimizando o fluxo de trabalho para secretárias e médicos e integrando novos serviços ao ecossistema.",
        "Implementei e expandi a cultura de documentação técnica dentro da equipe, estruturando changelogs e wikis para facilitar a manutenção e onboarding de novos membros.",
      ],
      skills: {
        Frontend: ["React.js", "React Native", "TypeScript", "Redux.js", "Storybook", "Styled Components", "HTML", "CSS"],
        Backend: ["Node.js", "REST"], "Banco de Dados": ["MongoDB", "SQL", "MySQL"],
        Infraestrutura: ["Azure DevOps", "AWS", "Docker", "Dynatrace", "Datadog", "Git"],
        Metodologias: ["Agile", "Scrum"], 
        Ferramentas: ["Firebase", "Microsoft Office", "Figma", "Adobe XD"],
      },
    },
    {
      role: "Desenvolvedora Web Júnior", company: "TMontec", companyUrl: "https://www.tmontec.com.br",
      period: { start: "09/2020", end: "08/2022" },
      summary: "Desenvolvi e mantive sistemas para um CRM integrado a um sistema de PDV (Ponto de Venda), otimizando a gestão no setor de varejo.",
      bullets: [
        "Sustentei e evoluí aplicações em Laravel e PHP, garantindo estabilidade e performance.",
        "Estruturei a documentação técnica dos sistemas, padronizando processos internos e melhorando a eficiência da equipe.",
        "Atuei em uma equipe reduzida, sendo responsável por garantir a continuidade e modernização de sistemas legados.",
      ],
      skills: { 
        Frontend: ["Vue.js", "JavaScript", "HTML", "CSS", "Bootstrap"], 
        Backend: ["PHP", "Laravel"], 
        "Banco de Dados": ["SQL", "MySQL", "Microsoft SQL Server"], 
        Infraestrutura: ["Git", "GitLab"], 
        Ferramentas: ["Microsoft Office"] 
      },
    },
    {
      role: "Estagiária de Programação", company: "Turim", companyUrl: "https://site.turimsoft.com.br",
      period: { start: "02/2020", end: "05/2020" },
      summary: "Desenvolvi scripts para automação de processos de BPO, otimizando fluxos operacionais internos.",
      bullets: [
        "Prestei suporte e manutenção a sistemas PHP legados em uma empresa do setor fiscal.",
        "Iniciei a formalização da documentação técnica dos sistemas, estruturando um material interno que foi adotado pela empresa.",
      ],
      skills: { 
        Frontend: ["JavaScript", "HTML", "CSS"], 
        Backend: ["PHP", "Python"], 
        "Banco de Dados": ["SQL", "MySQL", "Microsoft SQL Server"], 
        Ferramentas: ["Microsoft Office"] 
      },
    },
  ],
  languages: [
    { language: "Inglês", level: "Avançado" },
    { language: "Espanhol", level: "Básico" },
  ],
  education: { course: "Análise e Desenvolvimento de Sistemas", institution: "Fatec São Caetano do Sul - Antônio Russo", period: { start: "01/2017", end: "12/2020" } },
};
