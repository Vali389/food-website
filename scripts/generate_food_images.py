"""One-time script to pre-generate AI food images via Gemini Nano Banana."""
import asyncio
import os
import base64
import sys
from pathlib import Path
from dotenv import load_dotenv

load_dotenv("/app/backend/.env")

from emergentintegrations.llm.chat import LlmChat, UserMessage

OUTPUT_DIR = Path("/app/frontend/public/menu")
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

FOOD_ITEMS = [
    # slug, prompt
    ("hyderabadi-chicken-biryani", "A luxurious overhead shot of authentic Hyderabadi Chicken Biryani in a copper handi, fluffy saffron-stained basmati rice, tender chicken pieces, fried onions, mint leaves, garnished with cashews and raisins, steam rising, dramatic moody studio lighting, dark wooden table, photorealistic, food photography, high detail"),
    ("mutton-dum-biryani", "Premium Mutton Dum Biryani served in a traditional brass handi, succulent mutton chunks, layered basmati rice with saffron streaks, garnished with caramelized onions and coriander, cinnamon sticks visible, warm golden lighting, rustic Indian setting, photorealistic food photography"),
    ("veg-paneer-biryani", "Vibrant Veg Paneer Biryani in a copper bowl, golden paneer cubes, mixed vegetables, fragrant basmati rice with saffron, mint and coriander leaves, served on a marble surface with side raita, soft natural lighting, photorealistic"),
    ("lucknowi-biryani", "Royal Lucknowi Awadhi Biryani in a silver platter, delicate long-grain basmati, tender chicken, sprinkled with edible silver leaf and rose petals, aromatic spices, elegant Mughal-style presentation, warm cinematic lighting, photorealistic"),
    ("prawn-biryani", "Spicy Prawn Biryani in a coastal style, jumbo prawns over fluffy basmati rice, curry leaves, red chili, coconut on the side, served in a black ceramic bowl, dramatic side lighting, ocean-inspired plating, photorealistic food photography"),
    ("kacchi-gosht-biryani", "Traditional Kacchi Gosht Biryani sealed and served in earthenware pot, marinated mutton cooked with rice, saffron infused, garnish of brown onions and ghee glaze, smoky steam, dark moody lighting, photorealistic"),

    ("paneer-butter-masala", "Creamy Paneer Butter Masala with rich tomato gravy, soft cubes of paneer, swirl of fresh cream and butter on top, garnished with kasuri methi and coriander, served in a brass bowl with naan, warm golden lighting, photorealistic"),
    ("dal-makhani", "Slow-cooked Dal Makhani in a dark cast iron kadhai, glossy black lentils with cream swirl, butter cube melting on top, garnished with ginger juliennes, rustic background, moody warm lighting, photorealistic"),
    ("veg-thali", "Royal Indian Vegetarian Thali on a brass plate, multiple small bowls of dal, sabzi, raita, pickle, papad, basmati rice, jeera rice, naan, gulab jamun, vibrant colors, overhead flat lay, natural lighting, photorealistic"),
    ("palak-paneer", "Vibrant green Palak Paneer in a copper bowl, spinach gravy with paneer cubes, cream drizzle, garnish of crushed ginger, served with garlic naan, warm rustic lighting, photorealistic food photography"),

    ("butter-chicken", "Iconic Butter Chicken with rich creamy tomato gravy, tender tandoor-grilled chicken, swirl of cream and butter, fresh coriander leaves, served in a copper kadhai with butter naan beside, soft warm lighting, photorealistic"),
    ("chicken-tikka", "Smoky Chicken Tikka skewers on a sizzling cast iron platter, charred edges, vibrant orange marinade, lemon wedges, sliced onions, mint chutney in a small bowl, smoke rising, dramatic dark moody lighting, photorealistic"),
    ("mutton-rogan-josh", "Kashmiri Mutton Rogan Josh in a clay bowl, deep red gravy with floating oil, tender mutton pieces, garnished with fennel and coriander, served with steamed rice, warm cinematic lighting, photorealistic"),
    ("tandoori-chicken", "Half Tandoori Chicken on a sizzling iron platter, charred red marinated chicken, lemon wedge, onion rings, green chutney, smoke effect, dark wooden background, dramatic studio lighting, photorealistic"),

    ("hakka-noodles", "Indo-Chinese Veg Hakka Noodles in a black bowl, glossy stir-fried noodles with julienned vegetables, green onions garnish, chopsticks beside, steam rising, neon-lit street food atmosphere, photorealistic"),
    ("gobi-manchurian", "Crispy Gobi Manchurian in a glossy spicy-sweet sauce, garnished with spring onions and sesame seeds, served on a black slate plate, vibrant red sauce, photorealistic food photography"),
    ("schezwan-fried-rice", "Spicy Schezwan Fried Rice in a wok, red-tinged rice with vegetables, scrambled egg, spring onions, chili flakes, served in a black bowl, dramatic lighting, photorealistic"),
    ("chilli-paneer", "Dry Chilli Paneer cubes glistening in spicy red sauce, capsicum chunks, onions, green chilies, garnished with spring onions, served on a white plate, vibrant colors, photorealistic"),

    ("gulab-jamun", "Two glossy Gulab Jamuns soaked in golden saffron sugar syrup, served in a small ceramic bowl, garnished with crushed pistachios and saffron strands, warm romantic lighting, photorealistic"),
    ("kulfi-falooda", "Traditional Indian Kulfi Falooda in a tall glass, layered with rose syrup, vermicelli, basil seeds, malai kulfi slices on top, rose petals garnish, soft pastel lighting, photorealistic"),
    ("rasmalai", "Soft saffron Rasmalai dumplings floating in thickened cardamom milk, garnished with chopped pistachios and almonds, served in a silver bowl, elegant lighting, photorealistic"),

    ("mango-lassi", "Tall glass of creamy yellow Mango Lassi, topped with mango cubes and mint leaf, condensation on glass, mango slices beside, bright summer lighting, photorealistic"),
    ("masala-chai", "Steaming hot Masala Chai in a clay kulhad cup, swirling steam, ginger and cardamom pods beside, rustic wooden background, warm cozy lighting, photorealistic"),
    ("rose-falooda", "Layered Rose Falooda in a tall glass, pink rose syrup, vermicelli noodles, sweet basil seeds, scoop of vanilla ice cream on top, garnished with rose petals and pistachios, photorealistic"),
]


async def generate_one(slug: str, prompt: str, api_key: str):
    out_path = OUTPUT_DIR / f"{slug}.png"
    if out_path.exists():
        print(f"[SKIP] {slug} already exists")
        return
    try:
        chat = LlmChat(api_key=api_key, session_id=f"food-{slug}", system_message="You generate hyper-realistic food photography images.")
        chat.with_model("gemini", "gemini-3.1-flash-image-preview").with_params(modalities=["image", "text"])
        msg = UserMessage(text=prompt)
        text, images = await chat.send_message_multimodal_response(msg)
        if images:
            image_bytes = base64.b64decode(images[0]["data"])
            with open(out_path, "wb") as f:
                f.write(image_bytes)
            print(f"[OK] {slug} -> {out_path}")
        else:
            print(f"[FAIL] {slug}: no image returned")
    except Exception as e:
        print(f"[ERR] {slug}: {e}")


async def main():
    api_key = os.getenv("EMERGENT_LLM_KEY")
    if not api_key:
        print("EMERGENT_LLM_KEY missing")
        sys.exit(1)
    for slug, prompt in FOOD_ITEMS:
        await generate_one(slug, prompt, api_key)


if __name__ == "__main__":
    asyncio.run(main())
