import numpy as np
import librosa
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.preprocessing import StandardScaler

songs = [
    "static/audio/eminem.mp3",
    "static/audio/eminem.mp3",
    "static/audio/wiz.mp3"
]

def extract_features(file_path):
    try:
        y, sr = librosa.load(file_path, duration=60)

        # --- Extraction des features ---
        mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
        chroma = librosa.feature.chroma_stft(y=y, sr=sr)
        centroid = librosa.feature.spectral_centroid(y=y, sr=sr)
        rolloff = librosa.feature.spectral_rolloff(y=y, sr=sr)
        zcr = librosa.feature.zero_crossing_rate(y)
        tempo, _ = librosa.beat.beat_track(y=y, sr=sr)

        # --- Moyenne + aplatissement en 1D ---
        mfcc = np.mean(mfcc, axis=1)
        chroma = np.mean(chroma, axis=1)
        centroid = np.mean(centroid, axis=1)
        rolloff = np.mean(rolloff, axis=1)
        zcr = np.mean(zcr, axis=1)
        tempo = np.array([tempo]).flatten()  # ✅ garantit 1D

        print("MFCC min/max:", mfcc.min(), mfcc.max())
        # --- Fusion ---
        features = np.hstack([
            mfcc.flatten(),
            chroma.flatten(),
            centroid.flatten(),
            rolloff.flatten(),
            zcr.flatten(),
            tempo
        ])

        return features

    except Exception as e:
        print(f"Erreur lors de la lecture de {file_path}: {e}")
        return np.zeros(13 + 12 + 1 + 1 + 1 + 1)

# ---- Extraction ----
all_features = [extract_features(song) for song in songs]

# ---- Normalisation ----
scaler = StandardScaler()
all_features_scaled = scaler.fit_transform(all_features)

# ---- Similarité ----
similarity_matrix = cosine_similarity(all_features_scaled)

print("🎧 Matrice de similarité améliorée :")
print(similarity_matrix)
