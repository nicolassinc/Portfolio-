export interface Course {
  code?: string;
  name: string;
  grade?: string;
  workload: number;
  freq?: string;
  status: 'Aprovado' | 'Em Curso' | 'A Cursar';
  series: number;
}

export interface Degree {
  name: string;
  type: string;
  institution: string;
  expectedCompletion: string;
  curriculum: string;
  status: string;
  completedWorkload: number;
  completedPercentage: number;
  courses: Course[];
}

export interface Experience {
  role: string;
  company: string;
  description: string;
  period: string;
  activities: string[];
  skillsAssociated: string[];
}

export interface Certification {
  name: string;
  institution: string;
  year: string;
  workload: string;
  category: 'IA & Inovação' | 'Finanças & Contabilidade' | 'Administração & Produtividade';
  authCode?: string;
}

export interface Skill {
  name: string;
  level: 'Avançado' | 'Intermediário' | 'Básico';
  category: 'Finanças' | 'Administração' | 'IA / Ferramentas' | 'Soft Skills';
}
