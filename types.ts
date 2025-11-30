export interface Segment {
  id: string;
  content: string;
  wordCount: number;
  reasoning?: string; // Why the AI cut it here
}

export interface ProcessingState {
  isProcessing: boolean;
  error: string | null;
  progress: number; // 0 to 100
}

export enum ViewMode {
  Input = 'INPUT',
  Results = 'RESULTS'
}