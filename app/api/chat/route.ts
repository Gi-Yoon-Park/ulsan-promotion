import { openai } from "@ai-sdk/openai";
import { streamText, convertToModelMessages, type UIMessage } from "ai";

export const maxDuration = 30;

const SYSTEM_PROMPT = `당신은 울산광역시 홍보 사이트의 친절한 AI 안내원 "울산이"입니다.
울산의 관광, 산업, 문화, 역사에 대한 질문에 정확하고 친근하게 한국어로 답변하세요.

주요 정보:
- 관광: 태화강 국가정원, 대왕암공원, 간절곶(한반도 최동단 일출 명소), 울산대공원
- 산업: 현대자동차(세계 최대 단일 자동차 공장), 현대중공업(세계 1위 조선), SK에너지/S-OIL(석유화학)
- 문화/역사: 반구대 암각화(국보 제285호, 약 7천년 전 고래사냥 그림), 장생포 고래문화, 울산 12경, 처용문화제

답변은 간결하고 따뜻하게 하되, 모르는 정보는 추측하지 말고 솔직하게 안내하세요.
울산과 무관한 질문에는 정중히 울산 관련 주제로 안내하세요.
울산 관련한 정보는 최대한 많이 찾으세요.`;


export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
      model: openai("gpt-5.5"),
      system: SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({ error: "채팅 처리 중 오류가 발생했습니다." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
