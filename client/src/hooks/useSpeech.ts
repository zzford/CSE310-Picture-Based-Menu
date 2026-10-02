// Wraps the browser Web Speech API. Swap in recorded audio here later.
export function useSpeech() {
  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  };
  return { speak };
}
