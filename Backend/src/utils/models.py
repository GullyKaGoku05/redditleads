import os
import time
from dotenv import load_dotenv
import google.generativeai as genai
from src.utils.cost_calculator import GeminiCostCalculator
import openai
import os
import httpx
from vertexai.preview.generative_models import GenerativeModel
import vertexai

load_dotenv() 
GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
GROQ_API_KEY = os.getenv('GROQ_API_KEY')
GCP_PROJECT_ID = os.getenv('GCP_PROJECT_ID', 'trim-field-474617-u5')
GCP_LOCATION = os.getenv('GCP_LOCATION', 'us-central1')

class Model:
    def __init__(self):
        self.gemini_api_key = GEMINI_API_KEY
        genai.configure(api_key=GEMINI_API_KEY)
        self.gemini_model = genai.GenerativeModel("gemini-2.5-pro")

        # Initialize Vertex AI with Gemini 2.5 Flash for lead checking
        # Using Gemini instead of GPT-OSS for better rate limits (300+ RPM vs 60 RPM)
        try:
            vertexai.init(project=GCP_PROJECT_ID, location=GCP_LOCATION)
            self.vertex_model = GenerativeModel("gemini-2.5-flash")
            print(f"✅ Vertex AI Gemini 2.5 Flash initialized: {GCP_PROJECT_ID} in {GCP_LOCATION}")
        except Exception as e:
            print(f"⚠️ Vertex AI init failed: {e}, falling back to Groq")
            # Fallback to Groq if Vertex AI fails
            try:
                self.openai_client = openai.OpenAI(
                    base_url="https://api.groq.com/openai/v1",
                    api_key=GROQ_API_KEY
                )
            except TypeError:
                http_client = httpx.Client()
                self.openai_client = openai.OpenAI(
                    base_url="https://api.groq.com/openai/v1",
                    api_key=GROQ_API_KEY,
                    http_client=http_client
                )
            self.vertex_model = None
        
        self.cost_calculator = GeminiCostCalculator("gemini-2.5-flash")


    def _format_messages_for_gemini(self, messages):
        """Convert messages from OpenAI format to Gemini format"""
        formatted_contents = []
        system_message = ""
        
        for message in messages:
            role = message.get('role', 'user')
            content = message.get('content', '')
            
            # Collect system message to prepend to first user message
            if role == 'system':
                system_message = content
                continue
            elif role == 'user':
                # Prepend system message to first user message if exists
                if system_message and not formatted_contents:
                    content = f"{system_message}\n\n{content}"
                formatted_contents.append({
                    "role": "user",
                    "parts": [{"text": content}]
                })
            elif role == 'assistant':
                formatted_contents.append({
                    "role": "model",
                    "parts": [{"text": content}]
                })
        
        return formatted_contents

    def gemini_chat_completion(self, messages): 
        # Convert messages to string for Gemini
        formatted_content = ""
        for message in messages:
            if message.get("role") == "system":
                formatted_content += f"System: {message['content']}\n\n"
            elif message.get("role") == "user":
                formatted_content += f"User: {message['content']}\n\n"
        
        delay = [0, 5, 10, 15, 20]
        # ===== Generate Response with Retry Logic =====
        for i in delay:
            try: 
                response = self.gemini_model.generate_content(
                    formatted_content + "\n\nPlease respond in JSON format.",
                    generation_config=genai.types.GenerationConfig(
                        response_mime_type="application/json"
                    )
                )
                return response.text
            except Exception as e:
                print(f"Error generating response: {e}")
                time.sleep(i)
                continue

        return "{}"
    
    def gemini_lead_checking(self, messages):
        # Use Vertex AI Gemini if available, otherwise fall back to Groq
        delay = [0, 1, 2, 3]  # Reduced retry delays for faster recovery

        for i in delay:
            try:
                if self.vertex_model:
                    # Use Vertex AI Gemini 2.5 Flash (better rate limits than GPT-OSS)
                    # Convert messages to a single prompt string
                    prompt = ""
                    for msg in messages:
                        role = msg.get('role', 'user')
                        content = msg.get('content', '')
                        if role == 'system':
                            prompt += f"System: {content}\n\n"
                        elif role == 'user':
                            prompt += f"User: {content}\n\n"
                        elif role == 'assistant':
                            prompt += f"Assistant: {content}\n\n"
                    
                    prompt += "\n\nPlease respond in JSON format."
                    
                    response = self.vertex_model.generate_content(
                        prompt,
                        generation_config={
                            "temperature": 0.0,
                            "max_output_tokens": 1024,
                            "response_mime_type": "application/json"
                        }
                    )
                    return response.text
                else:
                    # Fallback to Groq
                    response = self.openai_client.chat.completions.create(
                        model="llama-3.1-8b-instant",
                        messages=messages,
                        temperature=0.0,
                        stream=False,
                        response_format={"type": "json_object"}
                    )
                    return response.choices[0].message.content
            except Exception as e:
                print(f"Error generating response: {e}")
                time.sleep(i)
                continue

        return "{}"