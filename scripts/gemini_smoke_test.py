from google import genai
from google.genai import types
from pathlib import Path

PROJECT_ID = "prj15342-sap-agentic-tcoe"
LOCATION = "global"
MODEL_ID = "gemini-3.8-flash"

try:
    client = genai.Client(
        vertexai=True,
        project=PROJECT_ID,
        location=LOCATION,
        http_options=types.HttpOptions(api_version="v1"),
    )

    image_path = Path(
        r"C:/Users/Archit.Gupta/Pictures/meal.jpg"
    )

    response = client.models.generate_content(
        model=MODEL_ID,
        contents=[
            types.Part.from_bytes(
                data=image_path.read_bytes(),
                mime_type="image/jpeg",
            ),
            (
                "Describe the foods visible in this photo. "
                "Estimate portions cautiously and explain uncertainty. "
                "Do not claim exact weights or verified nutrition values."
            ),
        ],
        config=types.GenerateContentConfig(
            max_output_tokens=2048,
        ),
    )

    print("Success!")
    print(response.text)

except Exception as e:
    print("Image analysis failed:", e)