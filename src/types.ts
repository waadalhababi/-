export interface Resource {
  id: string;
  title: string;
  category: 'licensing' | 'incubator' | 'funding';
  description: string;
  url: string;
}

export interface BusinessPlan {
  projectName: string;
  sector: string;
  steps: {
    title: string;
    content: string;
  }[];
  recommendations: string[];
}
