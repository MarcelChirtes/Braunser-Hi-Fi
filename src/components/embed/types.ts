export interface EmbedAPI {
  play: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  setVolume: (vol: number) => void;
}

export interface EmbedEvents {
  onReady?: () => void;
  onEnd?: () => void;
  onProgress?: (seconds: number) => void;
  onDuration?: (seconds: number) => void;
}

export interface EmbedProps extends EmbedEvents {
  url: string;
  volume: number;
  playing: boolean;
  startSeconds?: number;
  endSeconds?: number;
}
