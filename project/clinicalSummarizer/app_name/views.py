from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

# Load the model and tokenizer **once** at startup

from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

MODEL_NAME = "facebook/bart-large-cnn"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)


@api_view(['POST'])
def summarize_clinical_report(request):
    report_text = request.data.get("report_text", "")
    if not report_text.strip():
        return Response({"error": "Clinical report text is empty."}, status=status.HTTP_400_BAD_REQUEST)

    try:
        input_text = f"Patient: {report_text} Assistant:"
        inputs = tokenizer(input_text, return_tensors="pt", max_length=512, truncation=True)

        summary_ids = model.generate(
            inputs['input_ids'],
            max_length=150,
            min_length=50,
            length_penalty=2.0,
            num_beams=4,
            no_repeat_ngram_size=3,
            early_stopping=True
        )

        summary = tokenizer.decode(summary_ids[0], skip_special_tokens=True)
        return Response({"summary": summary})

    except Exception as e:
        return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
