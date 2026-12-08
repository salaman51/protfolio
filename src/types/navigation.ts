export type PageRoute = 'home' | 'services' | 'about' | 'contact' | 'not-found';

export interface NavigateOptions {
  sectionId?: string;
  preselectedService?: string;
}
