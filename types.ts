export interface NavItem {
  label: string;
  href: string;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  SELECTING_KEY = 'SELECTING_KEY',
  GENERATING = 'GENERATING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface VideoState {
  status: GenerationStatus;
  videoUri: string | null;
  error: string | null;
}