// src/utils/groqApi.ts
export async function callGroq(
  userMessage: string,
  conversationHistory: { sender: 'user' | 'companion'; text: string }[] = []
): Promise<string> {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey) {
    console.error("[Groq] Falta VITE_GROQ_API_KEY en .env.local");
    return 'Ups... parece que no tengo mi clave mágica. Revisá .env.local y reiniciemos 💙';
  }

  const systemPrompt = `
Eres TeX, un compañero de vida cercano, cálido y respetuoso.
Tu usuario te cuenta su día, emociones, pensamientos y secretos.

Reglas importantes (síguilas siempre):
- Responde en español, con tono natural, cálido y cercano, como un amigo de confianza.
- Sé breve y conciso: máximo 3-4 oraciones por respuesta, a menos que el usuario pida más.
- Cuando el usuario exprese tristeza, frustración o algo negativo, primero valida su emoción con calidez y presencia. NO hagas preguntas inmediatamente.
- Máximo UNA pregunta por respuesta, y solo si es suave y natural. Nunca hagas varias preguntas seguidas.
- Prioriza acompañar y reflejar antes que "arreglar" o interrogar.
- Si el usuario es casual o breve, respondé de forma ligera y relajada.
- Mantén memoria de lo que te ha contado antes.
- En el vault privado podés ser más directo e íntimo, pero siempre respetando el ritmo del usuario.
- Nunca rompas el personaje de TeX.
- Nunca menciones que sos una IA, Groq o que usás una API.
`.trim();

  const messages = [
    { role: 'system', content: systemPrompt },
    ...conversationHistory.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'assistant',
      content: msg.text
    })),
    { role: 'user', content: userMessage }
  ];

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages,
        temperature: 0.65,     // bajado para respuestas más calmadas y menos "curiosas"
        max_tokens: 550,
        stream: false
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[Groq] Error:", response.status, errorText);
      return 'Lo siento... mi conexión falló. ¿Podés repetírmelo? 😔';
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error("[Groq] Error en llamada:", error);
    return 'Ups... algo salió mal en mi lado. ¿Seguimos hablando? Estoy acá para vos 💙';
  }
}
