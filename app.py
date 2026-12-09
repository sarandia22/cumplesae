from flask import Flask, render_template

app = Flask(__name__)

CARTA = {
    "de": "Wen",
    "para": "Sad",
    "titulo": "¡¡¡Feliz cumpleaños :D!!!",
    "pregunta": "¿sabes que te aprecio mucho?",
    "cita": "Si vienes, por ejemplo, a las cuatro de la tarde, "
    "desde las tres yo empezaría a ser dichoso. Cuanto más "
    "avance la hora, más feliz me sentiré. A las cuatro en punto, "
    "estaré agitado e inquieto; ¡descubriré el precio de la felicidad!"
    "Pero si vienes a cualquier hora, ",
    "subtitulo": "nunca sabré a qué hora preparar mi corazón...",
    "estrofas": [
        [
            "Eres una persona maravillosa, brillante y alegre,",
            "una muy buena persona que merece lo mas bueno de la vida",
            "siempre estas para mi igual que jesa y eso lo aprecio bastante",
            "ambos son amistades muy importantes para mi.",
        ],
        [
            "gracias por estar para mi ",
            "y ser alguien importante en mi vida",
            "ojala te la hayas pasado muy bien en tu dia",
            "espero mi parte de pastel por paloma mensajera je.",
        ],
        [
            "Muchas felicidades saeeee,",
        
        ],
    ],
    "firma": "Con cariño, Wen 💛",
}


@app.route("/")
def index():
    return render_template("index.html", c=CARTA)


if __name__ == "__main__":
    app.run(debug=True)
