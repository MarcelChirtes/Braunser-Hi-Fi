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

  let embed: JSX.Element | null = null;

  switch (type) {
    case "youtube":
      embed = <YoutubeEmbed {...commonProps} />;
      break;
    case "soundcloud":
      embed = <SoundCloudEmbed {...commonProps} />;
      break;
    case "spotify":
      embed = <SpotifyEmbed {...commonProps} />;
      break;
    case "vimeo":
      embed = <VimeoEmbed {...commonProps} />;
      break;
    case "direct":
    default:
      embed = <DirectAudioEmbed {...commonProps} />;
      break;
  }

  return (
    <div className="embed-frame">
      {embed}
      <div className="embed-mask" aria-hidden="true" />
    </div>
  );
}
