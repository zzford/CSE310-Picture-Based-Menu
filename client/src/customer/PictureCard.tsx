import { useSpeech } from "../hooks/useSpeech";

interface Props {
  imageUrl: string;
  caption: string;
  spokenLabel: string;
  disabled?: boolean;
  onSelect: () => void;
}

// Image + caption; speaks the label out loud when tapped.
export default function PictureCard({ imageUrl, caption, spokenLabel, disabled, onSelect }: Props) {
  const { speak } = useSpeech();
  return (
    <button
      className="picture-card"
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
