
from pathlib import Path
from mutagen.id3 import ID3, TIT2, TPE1, TALB, APIC
import os



# 📂 Chemins
MUSIC_FOLDER = Path("C:/Users/Manasoa/Music/")
COVER_FOLDER = Path(os.getcwd()) / "cover"
COVER_FOLDER.mkdir(exist_ok=True)
def les_hit():
    t = []
    if MUSIC_FOLDER.exists():
       for file in MUSIC_FOLDER.rglob("*.mp3"):
           try:
               tags = ID3(file)
               title = tags.get('TIT2', TIT2(text=file.name.replace(".mp3",""))).text[0]
               artist = tags.get('TPE1', TPE1(text='Artiste inconnu')).text[0]
               album = tags.get('TALB', TALB(text='Album inconnu')).text[0]

               # ✅ Nom du fichier mp3 (sans chemin)
               filename = file

               # ✅ Extraction cover
               cover_filename = "vazo_cover.jpg"
               for tag in tags.values():
                   if isinstance(tag, APIC):
                       cover_filename = f"{title}_{artist}.jpg".replace(" ", "_")
                       cover_path = COVER_FOLDER / cover_filename
                       with open(cover_path, "wb") as img_out:
                           img_out.write(tag.data)
                       print(f"✅ Pochette extraite : {cover_filename}")
                       break

           except Exception as e:
               print(f"⚠️ Erreur lecture tags pour {file}: {e}")
               title = file.name.replace(".mp3","")
               artist = "Artiste Inconnue"
               album = 'Album inconnu'
               filename = file
               cover_filename = "vazo_cover.jpg"
        
           song = {
                        "title":f"{title}",
                        "artist":f"{artist}",
                        "album":f"{album}",
                        "filename":f"{filename}",
                        "cover_filname":f"{cover_filename}"
                   } 
           t.append(song)
            
    return t


# tab = les_hit()
# print(tab)

        # ✅ Insertion dans MySQL
#         cursor.execute("""
#             INSERT INTO songs (title, artist, album, filename, cover)
#             VALUES (%s, %s, %s, %s, %s)
#         """, (title, artist, album, filename, cover_filename))

#         print(f"🎵 Ajouté : {title} | {artist} | {album}")


# conn.commit()
# cursor.close()
# conn.close()
print("✅ Import terminé !")

