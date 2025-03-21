import OpenAI from 'openai';

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: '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',
  defaultHeaders: {
    'HTTP-Referer': 'https://fortune-calculator.com', // Replace with your actual site URL
    'X-Title': 'Fortune Calculator', // Replace with your actual site name
  },
  dangerouslyAllowBrowser: true
},);

export async function generateFortune(prompt: string): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: 'deepseek/deepseek-r1:free',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    return completion.choices[0].message.content || 'Unable to generate fortune at this time.';
  } catch (error) {
    console.error('Error generating fortune:', error);
    return 'An error occurred while generating your fortune. Please try again later.';
  }
}

export default openai;
