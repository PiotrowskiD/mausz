# Mausz czyta 💙

Mała strona z dobranockami czytanymi przez przyjaciół z **Mausz** dla małego **Aleksandra**.

Strona jest w pełni statyczna — działa na GitHub Pages bez żadnego budowania.

## Jak dodać swoją dobranockę

1. **Wgraj nagranie** do folderu `media/`.
   - Wideo: `.mp4`, `.webm`, `.mov`
   - Audio: `.mp3`, `.m4a`, `.wav`, `.ogg`
   - Najlepiej bez spacji i polskich znaków w nazwie pliku, np. `kasia-czerwony-kapturek.mp3`.

2. *(Opcjonalnie, tylko dla nagrań audio)* wgraj swoje zdjęcie do folderu `photos/`.
   Pokaże się ono na ekranie podczas słuchania. Jeśli nie dodasz zdjęcia,
   wyświetli się wspólna ilustracja Mausz.

3. **Dopisz jeden wpis** do pliku [`data/recordings.json`](data/recordings.json).
   To zwykła lista — dodaj swój obiekt na końcu (pamiętaj o przecinku
   pomiędzy wpisami):

   ```json
   [
     {
       "title": "Czerwony Kapturek",
       "reader": "Kasia",
       "file": "media/kasia-czerwony-kapturek.mp4",
       "photo": "photos/kasia.jpg"
     },
     {
       "title": "Miś Uszatek",
       "reader": "Tomek",
       "file": "media/tomek-mis-uszatek.mp3"
     }
   ]
   ```

   | Pole     | Opis                                                            |
   |----------|-----------------------------------------------------------------|
   | `title`  | Tytuł bajki                                                     |
   | `reader` | Kto czyta                                                       |
   | `file`   | Ścieżka do pliku w `media/`                                     |
   | `photo`  | *(opcjonalnie)* zdjęcie w `photos/` — tylko dla nagrań audio    |

   Typ (wideo / audio) rozpoznawany jest automatycznie po rozszerzeniu pliku.

4. **Zapisz i wyślij zmiany** (commit + push). Po chwili nagranie pojawi się na stronie.

## Podgląd lokalny

`fetch` listy nagrań nie zadziała przez `file://`, więc uruchom prosty serwer:

```bash
python3 -m http.server 8000
```

Następnie otwórz <http://localhost:8000>.

## Publikacja na GitHub Pages

W repozytorium: **Settings → Pages → Build and deployment → Deploy from a branch**,
wybierz gałąź `main` i folder `/ (root)`. Strona będzie dostępna pod adresem
`https://<użytkownik>.github.io/<repozytorium>/`.
