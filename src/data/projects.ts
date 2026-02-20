// Ce fichier sera complété en plusieurs étapes
// Partie 1: Interfaces et types

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: "Automatisation" | "Intelligence Artificielle" | "Développement Web";
  year: string;
  thumbnail: string;
  images: string[];
  technologies: string[];
  features: string[];
  challenge: string;
  solution: string;
  results: string[];
  link?: string;
  renderType: "mobile-app" | "website" | "chatbot" | "workflow" | "dashboard";
  screens: ProjectScreen[];
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
}

export interface ProjectScreen {
  id: string;
  title: string;
  description: string;
  type: "screen" | "page" | "flow" | "interface";
  content: ScreenContent;
}

export interface ScreenContent {
  mobileUI?: {
    statusBar?: { time: string; battery: string; signal: string };
    header?: { title: string; leftIcon?: string; rightIcon?: string };
    body: UIElement[];
    navigation?: { items: NavItem[] };
  };
  websiteUI?: {
    header?: { logo: string; menu: string[] };
    hero?: { title: string; subtitle: string; cta: string };
    sections: WebSection[];
    footer?: { links: string[] };
  };
  chatUI?: {
    messages: ChatMessage[];
    inputPlaceholder: string;
    suggestions?: string[];
  };
  workflowUI?: {
    nodes: WorkflowNode[];
    connections: WorkflowConnection[];
  };
  dashboardUI?: {
    widgets: DashboardWidget[];
    sidebar?: { items: SidebarItem[] };
    header?: { title: string; actions: string[] };
  };
}

export interface UIElement {
  type: "text" | "button" | "input" | "card" | "image" | "list" | "icon";
  content: string;
  style?: string;
  icon?: string;
}

export interface NavItem {
  label: string;
  icon: string;
  active?: boolean;
}

export interface WebSection {
  type: "hero" | "features" | "content" | "cta" | "gallery";
  title?: string;
  content: string;
  items?: string[];
}

export interface ChatMessage {
  role: "user" | "bot";
  content: string;
  timestamp: string;
  actions?: string[];
}

export interface WorkflowNode {
  id: string;
  type: string;
  label: string;
  icon: string;
  position: { x: number; y: number };
  color: string;
}

export interface WorkflowConnection {
  from: string;
  to: string;
  label?: string;
}

export interface DashboardWidget {
  id: string;
  type: "metric" | "chart" | "table" | "list";
  title: string;
  value?: string;
  data?: any;
  size: "small" | "medium" | "large";
}

export interface SidebarItem {
  label: string;
  icon: string;
  active?: boolean;
  badge?: string;
}

// Les projets seront ajoutés dans la partie 2
export { allProjects as projects, getProjectsByCategory, getProjectBySlug } from "./projects-complete";
