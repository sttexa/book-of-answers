import { NextResponse } from "next/server";
import { answers } from "@/data/answers";

function pickRandomAnswer() {
  const index = Math.floor(Math.random() * answers.length);
  return answers[index];
}

export async function GET() {
  const answer = pickRandomAnswer();

  return NextResponse.json({
    answer,
  });
}
