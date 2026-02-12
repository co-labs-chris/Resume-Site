export interface FocusArea {
  title: string;
  description: string;
  tags: string[];
}

export interface Signal {
  label: string;
  value: string;
  context: string;
}

export interface DefinitionProps {
  term: string;
  partOfSpeech: string;
  definition: string;
  className?: string;
}

export interface ToolCategory {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  tools: string[];
}