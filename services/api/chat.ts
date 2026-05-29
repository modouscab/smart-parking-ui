export async function askQuestion(question: string) {

  console.log(
    "NEXT_PUBLIC_API_URL =",
    process.env.NEXT_PUBLIC_API_URL
  );

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

  console.log("API URL USED =", apiUrl);


  const response = await fetch(
    `${apiUrl}/api/ai/chat`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to get AI response");
  }

  return response.json();
}