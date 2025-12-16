// src/app/api/generate-decor-suggestions/route.ts
import { generateDecorSuggestions, GenerateDecorSuggestionsInput } from "@/ai/flows/generate-decor-suggestions";
import { NextRequest, NextResponse } from "next/server";

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const input: GenerateDecorSuggestionsInput = await req.json();
    const result = await generateDecorSuggestions(input);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Error in generate-decor-suggestions API route:", error);
    let errorMessage = "An unknown error occurred.";
    if (error instanceof Error) {
        errorMessage = error.message;
    }
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
