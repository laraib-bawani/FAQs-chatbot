from flask import Flask, render_template, request, jsonify
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import json

app = Flask(__name__)

with open("faq.json", "r", encoding="utf-8") as file:
    faqs = json.load(file)
    

questions = [faq["question"] for faq in faqs]

vectorizer = TfidfVectorizer()
question_vectors = vectorizer.fit_transform(questions)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():

    user_message = request.json["message"]

    user_vector = vectorizer.transform([user_message])

    similarities = cosine_similarity(
        user_vector,
        question_vectors
    )

    best_match = similarities.argmax()
    best_score = similarities.max()

    if best_score < 0.30:
        return jsonify({
            "response":
            "Sorry, I don't understand that question. Please visit https://www.iba-suk.edu.pk/ for more information."
        })

    website = "https://www.iba-suk.edu.pk/"

    response = (
        faqs[best_match]["answer"]
        + "\n\nFor more details visit: "
        + website
    )

    return jsonify({
        "response": response
    })

if __name__ == "__main__":
    app.run(debug=True)