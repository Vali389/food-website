"""One-time script to generate the hero video with Sora 2."""
import os
from dotenv import load_dotenv

load_dotenv("/app/backend/.env")

from emergentintegrations.llm.openai.video_generation import OpenAIVideoGeneration

OUTPUT = "/app/frontend/public/hero-video.mp4"

PROMPT = (
    "Cinematic 12-second food montage. Begin with extreme close-up of flickering orange tandoor flames "
    "licking smoky chicken kebab skewers, embers glowing red. Slow pan to a steaming Hyderabadi chicken "
    "biryani in a hammered copper handi being uncovered, fragrant steam rising, saffron-stained basmati "
    "rice glistening with melted ghee, mint and fried onions garnish. Gentle dolly to butter chicken "
    "swirling with cream in a cast-iron kadhai, rich red gravy bubbling. Warm golden restaurant light, "
    "shallow depth of field, slow-motion smoke, hyper-realistic food photography, vibrant red and amber "
    "tones, ultra-detailed textures, 4K cinematic"
)


def main():
    api_key = os.environ.get("EMERGENT_LLM_KEY")
    if not api_key:
        raise RuntimeError("EMERGENT_LLM_KEY missing in /app/backend/.env")
    print("[INFO] Generating Sora 2 hero video (12s)... this can take 5-10 min")
    gen = OpenAIVideoGeneration(api_key=api_key)
    video_bytes = gen.text_to_video(
        prompt=PROMPT, model="sora-2", size="1280x720", duration=12, max_wait_time=900
    )
    if not video_bytes:
        raise RuntimeError("Video generation returned no bytes")
    gen.save_video(video_bytes, OUTPUT)
    print(f"[OK] Hero video saved to {OUTPUT}")


if __name__ == "__main__":
    main()
