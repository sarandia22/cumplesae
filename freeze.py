"""Genera una versión estática en /docs para publicarla en GitHub Pages."""
try:
    from flask_frozen import Freezer  
except ModuleNotFoundError as exc:
    raise SystemExit("Falta la dependencia 'Frozen-Flask'. Instálala con: pip install Frozen-Flask") from exc

from app import app

app.config["FREEZER_DESTINATION"] = "docs"
app.config["FREEZER_RELATIVE_URLS"] = True
Freezer(app).freeze()
print("Listo: carpeta 'docs/' generada.")
