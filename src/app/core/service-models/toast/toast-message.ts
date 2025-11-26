export interface ToastMessage {
  id: number;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
  remaining?: number;
  progress?: number;
  paused?: boolean;
}
