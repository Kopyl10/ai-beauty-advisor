import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Простой тестовый маршрут, чтобы проверить, что сервер жив
app.get("/api/ping", (req, res) => {
  res.json({ message: "pong" });
});

// Наш моковый beauty-advice без OpenAI
app.post("/api/beauty-advice", (req, res) => {
  const { skinType, concerns, tone, budget } = req.body;

  const mockResponse = {
    morning_routine: [
      {
        step: 1,
        title: "Gentle cleanser",
        description: `Use a gentle ${
          skinType || "skin-friendly"
        } cleanser to remove oil and impurities.`,
        product_tips: "Look for sulfate-free, fragrance-free formulas.",
      },
      {
        step: 2,
        title: "Hydrating toner",
        description:
          "Apply a hydrating toner to prep the skin for serum and cream.",
        product_tips: "Choose something with hyaluronic acid or glycerin.",
      },
      {
        step: 3,
        title: "Moisturizer with SPF",
        description: "Finish with a lightweight moisturizer including SPF 30+.",
        product_tips: "For daily use, SPF is non-negotiable.",
      },
    ],
    evening_routine: [
      {
        step: 1,
        title: "Makeup remover / oil cleanser",
        description:
          "Start with an oil-based cleanser to dissolve makeup and sunscreen.",
        product_tips: "Massage gently for 30–60 seconds, then rinse.",
      },
      {
        step: 2,
        title: "Water-based cleanser",
        description:
          "Follow with a mild water-based cleanser to fully clean the skin.",
        product_tips:
          "Avoid harsh foaming cleansers if you feel tightness afterward.",
      },
      {
        step: 3,
        title: "Targeted treatment",
        description: concerns
          ? `Use a serum targeted for: ${concerns}.`
          : "Use a gentle hydrating serum to support skin barrier.",
        product_tips:
          "Introduce active ingredients slowly (2–3 times per week).",
      },
      {
        step: 4,
        title: "Night cream",
        description: "Seal everything with a nourishing night cream.",
        product_tips: "If skin feels heavy or greasy, use a lighter gel-cream.",
      },
    ],
    makeup_advice: {
      foundation: {
        description: `Choose a ${
          tone || "skin-matching"
        } foundation with natural finish.`,
        shade_tips:
          "Test on the side of your face near the jawline in natural light.",
      },
      blush: {
        description: "Use a soft, blendable blush to give a healthy flush.",
        recommended_shades: ["soft peach", "warm pink", "rosy nude"],
        how_to_apply:
          "Apply to the apples of the cheeks and blend slightly upwards toward the temples.",
      },
      lips: {
        description: "Pick comfortable formulas that don’t dry your lips.",
        recommended_shades: ["nude rose", "soft mauve", "warm coral"],
        finish_tips:
          "For everyday, choose cream or satin finishes; for evening, you can go glossy.",
      },
    },
    extra_tips: [
      budget
        ? `Stick to mostly ${budget} products and invest in cleanser + moisturizer first.`
        : "You don’t need luxury products — consistency is more important than price.",
      "Always patch-test new active ingredients and introduce only one new product at a time.",
    ],
  };

  res.json(mockResponse);
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
