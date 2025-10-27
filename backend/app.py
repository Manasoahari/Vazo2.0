from flask import Flask, jsonify, send_from_directory, send_file, jsonify, request
from flask_cors import CORS
from import_song import les_hit
import os
from flask import Response
from test import process_audio
app = Flask(__name__)
CORS(app)  


MUSIC_FOLDER = "C:/Users/Manasoa/Music"
COVER_FOLDER = os.path.join(os.getcwd(), "cover")


UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@app.route("/upload", methods=["GET","POST"])
def upload_audio():
    if "audio" not in request.files:
        return jsonify({"error": "Aucun fichier reçu"}), 400

    audio_file = request.files["audio"]

    file_path = os.path.join(UPLOAD_FOLDER, audio_file.filename)
    audio_file.save(file_path)

    print(f"✅ Fichier reçu et sauvegardé : {file_path}")
    #Ilay fonction ho antsoina
    result = process_audio(audio_file)
    return jsonify({
        "message": "Fichier bien reçu", 
        "filename": audio_file.filename,
        "path" : file_path,
        "resultat" : result
    })

@app.route("/uploads/<filename>")
def upload_file(filename):
    return send_from_directory("upload", filename)
@app.route("/cover/<path:filename>")
def serve_cover(filename):
    return send_from_directory(COVER_FOLDER, filename)

@app.route("/albums")
def get_albums():
    # On récupère toutes les chansons depuis ta fonction les_hit()
    all_songs = les_hit()  # Retourne une liste de dicts avec album, cover_filename, etc.

    albums_dict = {}

    for song in all_songs:
        album_name = song.get("album")
        cover_filename = song.get("cover_filname")  # ou cover_filname selon ton code

        if album_name and album_name not in albums_dict:
            # ✅ Construit l'URL de la pochette
            cover_url = None
            if cover_filename:
                cover_url = f"http://localhost:5050/cover/{cover_filename}"
            else:
                cover_url = "/images/default-cover.jpg"

            albums_dict[album_name] = {
                "album": album_name,
                "cover_url": cover_url
            }

    # On retourne seulement 1 pochette par album
    unique_albums = list(albums_dict.values())

    return jsonify({"albums": unique_albums})


@app.route("/song/<path:songname>")
def serv_song(songname):
    return send_from_directory("/", songname)


@app.route('/covers/<path:filename>')
def get_cover(filename):
    return send_from_directory("cover", filename)

# @app.route("/les_hits")
# def les_hits():
#     list_song = les_hit()
#     return {"files":list_song}
@app.route("/les_hits")
def les_hits_api():
    raw_songs = les_hit()  
    
    base_url = "http://localhost:5050/play?path="
    
    songs = []
    for s in raw_songs:
        songs.append({
            "title": s.get("title", "Inconnu"),
            "artist": s.get("artist", "Inconnu"),
            "cover": f"http://localhost:5050/cover/{s['cover_filname']}",  # <== clé correcte
            "url": base_url + s["filename"]
        })
    
    return jsonify(songs)



@app.route("/play", methods=["GET"])
def play():
    # Récupérer le chemin du fichier en paramètre
    file_path = request.args.get("path")
    
    # Vérifier que le fichier existe
    if not os.path.exists(file_path):
        return jsonify({"error": "File not found"}), 404
    
    # Envoyer le fichier audio
    return send_file(file_path, mimetype="audio/mpeg")

#Musics
@app.route("/musics")
def get_musics_by_album():
    album_name = request.args.get("album")
    raw_songs = les_hit()  
    
    filtered_songs = [s for s in raw_songs if s.get("album") == album_name]

    
    base_audio_url = "http://localhost:5050/play?path="
    base_cover_url = "http://localhost:5050/cover/"

    result = []
    for s in filtered_songs:
        result.append({
            "title": s.get("title", "Inconnu"),
            "artist": s.get("artist", "Inconnu"),
            # ✅ Si cover_filename existe, on construit l’URL
            "cover": f"{base_cover_url}{s['cover_filname']}" if s.get("cover_filname") else "/images/default-cover.jpg",
            # ✅ Générer URL utilisable au lieu du chemin local Windows
            "url": f"{base_audio_url}{s['filename']}"
        })

    return jsonify({"musics": result})

@app.route("/artists")
def get_artists():
    raw_songs = les_hit()

    artists_dict = {}
    for s in raw_songs:
        artist_name = s.get("artist", "Artiste inconnu")
        cover_filename = s.get("cover_filname")  # ou cover_filname selon ton code
        if artist_name not in artists_dict:
            cover_url = f"http://localhost:5050/cover/{cover_filename}" if cover_filename else "/images/default-cover.jpg"
            artists_dict[artist_name] = {
                "name": artist_name,
                "cover": cover_url
            }

    return jsonify(list(artists_dict.values()))

if __name__ == "__main__":
    app.run(debug=True, port=5050)
