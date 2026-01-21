
export enum AppStage {
  UPLOAD = 'UPLOAD',
  MODEL_GEN = 'MODEL_GEN',
  VIDEO_GEN = 'VIDEO_GEN'
}

export interface GenerationState {
  originalImage: string | null;
  modelImage: string | null;
  videoUrl: string | null;
  loading: boolean;
  error: string | null;
  statusMessage: string;
}
