import { getAccessToken, getRefreshToken } from "@utils";
import { User } from "@types";

const apiKey = process.env.GOOGLE_VISION_API_KEY;
const EMAIL = process.env.TEMP_EMAIL || "email";
const PASSWORD = process.env.TEMP_PASSWORD || "password";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const askOcrToGoogleVisionApi = async (
  imageBase64: string
): Promise<any> => {
  const url = `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`;

  const body = {
    requests: [
      {
        image: { content: imageBase64 },
        features: [{ type: "DOCUMENT_TEXT_DETECTION" }],
      },
    ],
  };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Google Vision API error: ${response.statusText}`);
  }

  return response.json();
};

export const askToOpenAI = async ({
  preference,
  resume,
}: {
  preference: string;
  resume: string;
}): Promise<any> => {
  const apiKey = process.env.OPENAI_API_KEY;
  const url = "https://api.openai.com/v1/chat/completions";

  const content = createContent({ preference, resume });
  const body = {
    model: "gpt-4o",
    messages: [
      {
        role: "system",
        content:
          "당신은 이력서 분석 전문가입니다. 이력서를 분석하고 피드백을 제공하세요.",
      },
      {
        role: "user",
        content,
      },
    ],
    temperature: 0.6,
  };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.statusText}`);
  }

  return response.json();
};

const createContent = ({
  preference,
  resume,
}: {
  preference: string;
  resume: string;
}) => {
  const prompt = `
  기업의 선호사항: ${preference}
  \n
  이력서: ${resume}
  \n
  위 이력서와 기업의 선호사항을 바탕으로 이력서를 분석하고 피드백을 제공하세요.
  피드백은 마크다운 형식으로 출력하세요. 출력이 결과는 가독성이 좋아야 합니다.
  기타의 방법으로 가독성을 높여도 좋습니다.
  `;
  return prompt;
};

export const signIn = async (email: string, password: string) => {
  if (email !== EMAIL || password !== PASSWORD) {
    throw new Error("Wrong password");
  }
  const tempolaryUser: User = {
    id: "tempolaryUser",
    email,
  };
  const accessToken = getAccessToken(tempolaryUser);
  const refreshToken = getRefreshToken(tempolaryUser);
  return { accessToken, refreshToken };
};
