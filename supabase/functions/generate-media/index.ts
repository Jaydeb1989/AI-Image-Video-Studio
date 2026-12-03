
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return Response.json(
        { error: "Only POST requests are allowed" },
        { status: 405, headers: corsHeaders }
      );
    }

    const formData = await req.formData();

    const kind = formData.get("kind");
    const prompt = formData.get("prompt");

    if (kind !== "image" && kind !== "video") {
      return Response.json(
        { error: "Invalid media type" },
        { status: 400, headers: corsHeaders }
      );
    }

    if (!prompt || !String(prompt).trim()) {
      return Response.json(
        { error: "Prompt is required" },
        { status: 400, headers: corsHeaders }
      );
    }

    return Response.json(
      {
        success: false,
        message:
          "Edge Function connected. AI provider API key is not configured yet.",
      },
      { status: 501, headers: corsHeaders }
    );
  } catch (error) {
    return Response.json(
      { error: String(error) },
      { status: 500, headers: corsHeaders }
    );
  }
});
