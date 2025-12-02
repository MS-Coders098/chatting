import { Router } from "express"
import OpenAI from "openai";
const router = Router()

router.post("/", (req, res) => {

    const { prompt } = req.body;

    try {

        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const completion = openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            store: true,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            stream: true
        });
        completion.then((response) => {
            res.json(response.choices[0].message);
        }
        ).catch((error) => {
            console.error(error)
            res.status(500).json({ message: "Server Error" });
        });
    } catch (error) {

        console.error(error)
        res.status(500).json({ message: "Server Error" });

    }
})

export default router