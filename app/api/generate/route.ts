import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { unavailableEquipment, budget, space, goals, fitnessLevel, preferredWorkouts } = await req.json();

    if (!unavailableEquipment || !goals) {
      return NextResponse.json({ error: "Unavailable equipment and training goals are required." }, { status: 400 });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert home gym design specialist and strength coach. Provide detailed equipment alternatives and minimal home gym setups.";

    const userPrompt = `Create a comprehensive home gym setup and exercise alternative plan based on:

- Unavailable Gym Equipment: ${unavailableEquipment}
- Budget: ${budget || "Not specified"}
- Available Space: ${space || "Not specified"}
- Training Goals: ${goals}
- Fitness Level: ${fitnessLevel}
- Preferred Workout Styles: ${preferredWorkouts || "Not specified"}

Please provide:

1. **Equipment Alternatives Table** — For each piece of unavailable equipment in "${unavailableEquipment}", provide:
   | Missing Equipment | Home Alternative | How It Mimics the Movement |
   Explain the biomechanical equivalence.
2. **Minimal Home Gym Setup Recommendation** — Based on budget of ${budget || "flexible"}, recommend the highest-value equipment purchases:
   - Tier 1 (Must Have) — 2-3 items that give the most training bang for buck
   - Tier 2 (Great to Have) — 1-2 additional items
   - Tier 3 (Nice to Have) — if budget allows
3. **Space-Efficient Layout** — For space "${space || 'not specified'}": how to set up a functional training area, storage for equipment, and safety clearance.
4. **Exercise Library by Muscle Group / Movement** — For each major movement pattern, provide bodyweight and minimal equipment alternatives:
   - Push (bench press alternative)
   - Pull (row alternative, lat pulldown alternative)
   - Squat (leg press alternative)
   - Hip Hinge (deadlift alternative)
   - Carry / loaded carries
   - Core
5. **Resistance Band Progression** — If budget is ${budget || "limited"}, resistance bands can replace a significant amount of gym equipment. Provide a band progression guide (light → heavy, with exercise examples).
6. **Progressive Overload at Home** — How to implement progressive overload without traditional gym equipment:
   - Volume increases
   - Tempo manipulation
   - Mechanical disadvantage positions
   - Single limb variations
   - Time under tension
7. **Training Program for Home** — A ${fitnessLevel}-appropriate training split that can be done with the home equipment alternatives identified.
8. **Equipment Brands / Types to Buy** — Specific recommendations within budget ${budget || "any"}:
   - Adjustable dumbbells (what weight range)
   - Power rack recommendations (if space allows)
   - Pull-up bar types
   - Kettlebell weights
9. **Scaling for ${fitnessLevel} Level** — How the alternatives above will challenge a ${fitnessLevel} lifter effectively.
10. **Multi-Purpose Equipment** — Which single pieces of equipment (e.g., one adjustable bench + one set of dumbbells) can replace the most gym equipment?

Format with clear tables and specific product guidance. Be practical about what fits in a ${space || "home"} space.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("DeepSeek API error:", error?.message || error);
    return NextResponse.json(
      { error: "Failed to generate home gym plan. Please try again." },
      { status: 500 }
    );
  }
}
