export type ScreenId = 1 | 2 | 3 | 4 | 5;

export interface ScreenConfig {
  id: ScreenId;
  title?: string;
  body?: string;
  buttons: ButtonConfig[];
}

export interface ButtonConfig {
  label: string;
  variant: "primary" | "secondary";
  action: "next" | "fake" | "replay" | "hug";
  fakeMessage?: string;
  fakeResponseDelay?: number;
}

export interface ModalState {
  isOpen: boolean;
  message: string;
  onClose?: () => void;
}

export interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  size: number;
  txDeg: number;
  tyPx: number;
  txPx: number;
  delay: number;
  duration: number;
  shape: "rect" | "circle" | "star";
}
