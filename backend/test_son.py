# import speech_recognition as sr
# import pyttsx3
# import os
# import webbrowser

# # Initialisation du moteur vocal
# engine = pyttsx3.init()

# def parler(texte):
#     engine.say(texte)
#     engine.runAndWait()

# # Fonction de traitement de commande
# def traiter_commande(commande):
#     commande = commande.lower()

#     if "ouvrir bloc-notes" in commande:
#         parler("J'ouvre le bloc-notes.")
#         os.system("notepad.exe")

#     elif "ouvrir google" in commande:
#         parler("J'ouvre Google.")
#         webbrowser.open("https://www.google.com")

#     elif "joue de la musique" in commande:
#         parler("Lecture de musique.")
#         os.startfile("chemin\\vers\\ta\\musique.mp3")

#     elif "quitte" in commande or "ferme" in commande:
#         parler("À bientôt !")
#         exit()

#     else:
#         parler("Commande non reconnue.")

# # Initialisation de la reconnaissance vocale
# r = sr.Recognizer()

# with sr.Microphone() as source:
#     parler("Je vous écoute...")
#     print("🎙️ Parlez maintenant...")
#     audio = r.listen(source)

# try:
#     texte = r.recognize_google(audio, language="fr-FR")
#     print(f"🗣️ Vous avez dit : {texte}")
#     traiter_commande(texte)

# except sr.UnknownValueError:
#     parler("Désolé, je n'ai pas compris.")
# except sr.RequestError:
#     parler("Erreur de connexion au service de reconnaissance vocale.")
