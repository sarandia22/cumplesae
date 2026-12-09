# Carta de cumpleaños

Carta animada: sobre amarillo → click para abrir → carta + serpentinas + sonido → botón para cerrar.

```bash
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
Abre http://127.0.0.1:5000


Edita el diccionario `CARTA` en `app.py` (de, para, textos, firma).


GitHub Pages solo sirve archivos estáticos, así que genera la versión estática:
```bash
python freeze.py
```
Sube el repo, y en *Settings → Pages* elige la carpeta **/docs** de la rama `main`.

(Alternativa con Flask "vivo": Render o PythonAnywhere, comando `gunicorn app:app`.)
