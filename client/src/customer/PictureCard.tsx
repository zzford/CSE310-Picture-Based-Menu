import { useSpeech } from "../hooks/useSpeech";

interface Props {
  imageUrl: string;
  caption: string;
  spokenLabel: string;
  className?: string;
  disabled?: boolean;
  onSelect: () => void;
}

// Image + caption; speaks the label out loud when tapped.
export default function PictureCard({
  imageUrl,
  caption,
  spokenLabel,
  className,
  disabled,
  onSelect,
}: Props) {
  const { speak } = useSpeech();
  return (
    <button
      className={className ? `picture-card ${className}` : "picture-card"}
      type="button"
      disabled={disabled}
      onClick={() => {
        speak(spokenLabel);
        onSelect();
      }}
    >
      <img src={imageUrl} alt="" />
      <span>{caption}</span>
    </button>
  );
}
