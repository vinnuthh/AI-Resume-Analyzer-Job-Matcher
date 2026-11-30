
from dotenv import load_dotenv
from groq import Groq
import os

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    print("ERROR: Groq API key not found.")
else:
    try:
        client = Groq(api_key=api_key)

        response = client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=[
                {
                    "role": "user",
                    "content": "Reply with exactly: Groq connection successful!"
                }
            ],
            max_completion_tokens=100
        )

        print("SUCCESS:", response.choices[0].message.content)

    except Exception as error:
        print("Groq connection failed:", str(error))
