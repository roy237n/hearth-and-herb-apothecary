import { createServerFn } from "@tanstack/react-start";
import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

// Writes a factual description and specifications for a catalogue product,
// using web search so details come from published sources, not guesses.
export const generateProductDetails = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { name: string; category?: string }) => {
    const name = String(input.name ?? "").trim().slice(0, 100);
    if (!name) throw new Error("Enter a product name first");
    return { name, category: String(input.category ?? "").trim().slice(0, 60) };
  })
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: isAdmin } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (!isAdmin) throw new Error("Only admins can generate product details");
    let text = "";
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        tools: [{ type: "web_search" }],
        instructions:
          "You write product copy for GL Biochem Peptide, a peptide supplier. Research the product with web search and use only well-established, published facts (what the compound is, sequence/class, molecular formula, molecular weight, CAS number, form, typical storage). Never invent purity percentages, batch numbers, test results, certifications, doses or health claims. If a fact cannot be verified, leave it out. Do not mention other companies or brands. No 'research use only' or 'not for human consumption' wording. Do not include citations, links or source markers in the text.",
        input: `Product: ${data.name}${data.category ? ` (category: ${data.category})` : ""}. Write a concise 2-4 sentence description and a specifications list with one 'Label: value' per line.`,
        text: {
          format: {
            type: "json_schema",
            name: "product_details",
            strict: true,
            schema: {
              type: "object",
              additionalProperties: false,
              required: ["description", "specifications"],
              properties: { description: { type: "string" }, specifications: { type: "string" } },
            },
          },
        },
      });
      for await (const ev of stream) if (ev.type === "response.output_text.delta") text += ev.delta;
    } catch (err) {
      if (err instanceof GatewayError) {
        console.error("details failed", err.code, err.httpStatus);
        throw new Error(err.httpStatus === 402 ? "AI credits are used up." : err.httpStatus === 429 ? "Too many requests, try again shortly." : "Could not generate details.");
      }
      throw err;
    }
    const parsed = JSON.parse(text) as { description: string; specifications: string };
    return { description: parsed.description.trim(), specifications: parsed.specifications.trim() };
  });
