import { HfInference } from '@huggingface/inference'
import 'dotenv/config'

const hf = new HfInference(process.env.HF_API_TOKEN)

const userMessage = 'create a wallet for me'

const systemPrompt = process.env.systemPrompt

const finalPrompt = `${systemPrompt} User message starts from here onwards: ${userMessage}`


const resp = await hf.textGeneration({
    model: 'EleutherAI/gpt-neo-1.3B',
    inputs: finalPrompt,
    parameters: { max_new_tokens: 60 }
})

console.log(resp)