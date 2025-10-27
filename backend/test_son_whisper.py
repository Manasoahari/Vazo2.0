# import whisper
# import sounddevice as sd
# from scipy.io.wavfile import write
# import tempfile

# # Paramètres d'enregistrement
# samplerate = 16000  # 16 kHz requis par Whisper
# duration = 5  # Durée de l'enregistrement en secondes

# print("🎙️ Parle maintenant...")
# audio = sd.rec(int(samplerate * duration), samplerate=samplerate, channels=1, dtype='int16')
# sd.wait()
# print("✅ Enregistrement terminé.")

# # Sauvegarde temporaire du fichier audio
# with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
#     write(f.name, samplerate, audio)
#     audio_path = f.name

# # Charger Whisper (tiny ou base pour rester léger)
# print("⏳ Transcription en cours...")
# model = whisper.load_model("tiny")  # ou "base" si tu veux plus précis
# result = model.transcribe(audio_path, language="fr")

# # Afficher le résultat
# print("🗣️ Vous avez dit :", result["text"])
