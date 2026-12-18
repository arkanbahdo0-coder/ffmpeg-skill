"""MCP-Server „gemini-media“: lässt Gemini Bilder, Videos und YouTube-Links ansehen.

Werkzeug analyze_media(source, prompt): source = lokaler Pfad oder YouTube-URL.
Schlüssel: GEMINI_API_KEY aus der Umgebung. In Cloud-Sitzungen setzt der Netzwerk-Proxy
den echten Schlüssel ein; dann genügt ein Platzhalter (z. B. GEMINI_API_KEY=proxy).
Dateien werden zu Google hochgeladen (Gemini Files API) und danach wieder gelöscht.
"""
import mimetypes, os, re, time
from google import genai
from google.genai import types
from mcp.server.fastmcp import FastMCP

MODEL = os.environ.get("GEMINI_MODEL", "gemini-3.5-flash")
MAX_BYTES = 100 * 1024 * 1024
YT = re.compile(r"^https?://(www\.)?(youtube\.com|youtu\.be)/")

mcp = FastMCP("gemini-media")


def _client():
    key = os.environ.get("GEMINI_API_KEY")
    if not key:
        raise RuntimeError("GEMINI_API_KEY fehlt")
    return genai.Client(api_key=key)


@mcp.tool()
def analyze_media(source: str, prompt: str) -> str:
    """Gemini sieht sich ein Bild, ein Video (lokaler Pfad) oder einen YouTube-Link an und beantwortet prompt."""
    client = _client()
    if YT.match(source):
        part = types.Part(file_data=types.FileData(file_uri=source))
        return client.models.generate_content(model=MODEL, contents=[part, prompt]).text
    path = os.path.abspath(source)
    if not os.path.isfile(path):
        raise ValueError(f"Datei nicht gefunden: {path}")
    if os.path.getsize(path) > MAX_BYTES:
        raise ValueError("Datei größer als 100 MB")
    mime = mimetypes.guess_type(path)[0] or ""
    if not mime.startswith(("image/", "video/")):
        raise ValueError(f"Kein Bild oder Video: {mime or 'unbekannt'}")
    f = client.files.upload(file=path, config={"mime_type": mime})
    try:
        while f.state and f.state.name == "PROCESSING":  # Videos brauchen Verarbeitung
            time.sleep(3)
            f = client.files.get(name=f.name)
        if f.state and f.state.name == "FAILED":
            raise RuntimeError("Gemini konnte die Datei nicht verarbeiten")
        return client.models.generate_content(model=MODEL, contents=[f, prompt]).text
    finally:
        client.files.delete(name=f.name)


if __name__ == "__main__":
    mcp.run()
