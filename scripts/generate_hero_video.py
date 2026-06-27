"""One-time script to generate the hero video with Sora 2."""
import os
from dotenv import load_dotenv

load_dotenv("/app/backend/.env")

from emergentintegrations.llm.openai.video_generation import OpenAIVideoGeneration

OUTPUT = "/app/frontend/public/hero-video.mp4"

PROMPT = (
    "Cinematic slow-motion close-up of a steaming Hyderabadi chicken biryani in a copper handi, "
    "saffron-stained basmati rice glistening, fried onions and mint garnish, warm golden light, "
    "soft smoke rising, shallow depth of field, gentle camera push-in, food photography aesthetic, "
    "hyper-realistic, restaurant ambience"
)


def main():
    api_key = os.environ.get("EMERGENT_LLM_KEY")
    if not api_key:
        raise RuntimeError("EMERGENT_LLM_KEY missing in /app/backend/.env")
    print("[INFO] Generating Sora 2 hero video... this can take 2-5 min")
    gen = OpenAIVideoGeneration(api_key=api_key)
    video_bytes = gen.text_to_video(
        prompt=PROMPT, model="sora-2", size="1280x720", duration=4, max_wait_time=600
    )
    if not video_bytes:
        raise RuntimeError("Video generation returned no bytes")
    gen.save_video(video_bytes, OUTPUT)
    print(f"[OK] Hero video saved to {OUTPUT}")


if __name__ == "__main__":
    main()
