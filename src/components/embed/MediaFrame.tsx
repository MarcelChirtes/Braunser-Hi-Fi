import { detectTrackType } from "../../lib/mediaDetection";
import type { EmbedProps, EmbedAPI } from "./types";
import { YoutubeEmbed } from "./YoutubeEmbed";
import { SoundCloudEmbed } from "./SoundCloudEmbed";
import { SpotifyEmbed } from "./SpotifyEmbed";
import { VimeoEmbed } from "./VimeoEmbed";
import { DirectAudioEmbed } from "./DirectAudioEmbed";

interface Props extends EmbedProps {
  onAPI?: (api: EmbedAPI | null) => void;
}

export function MediaFrame({ url, onAPI, ...rest }: Props) {
  const type = detectTrackType(url);
  const commonProps = { url, onAPI, ...rest };

  switch (type) {
    case "youtube":
      return <YoutubeEmbed {...commonProps} />;
    case "soundcloud":
      return <SoundCloudEmbed {...commonProps} />;
    case "spotify":
      return <SpotifyEmbed {...commonProps} />;
    case "vimeo":
      return <VimeoEmbed {...commonProps} />;
    case "direct":
    default:
      return <DirectAudioEmbed {...commonProps} />;
  }
}
