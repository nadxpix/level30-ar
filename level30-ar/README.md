# LEVEL 30 UNLOCKED — Choose Your Player

Eine statische, mobil optimierte Web-Einladung mit den drei mitgelieferten, bereits geriggten und animierten GLB-Avataren. Keine native App, kein Backend, kein kostenpflichtiges AR-SDK. Die 3D-Komponente ist das kostenlose Open-Source-Projekt model-viewer (Version 4.1.0), das beim Öffnen über jsDelivr geladen wird. Eine Internetverbindung ist daher erforderlich.

## 1. Auf dem Mac starten

1. ZIP entpacken. Den Ordner `level30-ar` z. B. nach `/Users/nadjapirchheim/Desktop/30er/Ar/` verschieben. Die Original-GLBs werden nicht benötigt und nicht überschrieben; Kopien liegen in `assets/`.
2. Terminal öffnen und den folgenden Befehl ausführen (Pfad bei Bedarf anpassen):

   ```bash
   cd /Users/nadjapirchheim/Desktop/30er/Ar/level30-ar
   python3 -m http.server 8000
   ```

3. `http://localhost:8000` in Chrome oder Safari öffnen. Nicht per Doppelklick auf `index.html` starten: Bei `file://` können GLB-Laden, JavaScript und Kamera eingeschränkt sein.
4. START GAME oder Ohne Kamera starten wählen. Die Pfeile und Punkte wechseln den Player. Mit dem Button links neben PLACE IN YOUR ROOM wechselst du die Animation. Ziehen dreht den Avatar; Pinch/Scroll zoomt.
5. Terminal mit Ctrl+C beenden, wenn du fertig bist.

Falls Python 3 nicht installiert ist, kannst du alternativ die kostenlose VS-Code-Erweiterung Live Server verwenden und `index.html` darüber öffnen.

## 2. Kostenlos auf GitHub Pages veröffentlichen

1. Bei https://github.com/ anmelden und ein neues **öffentliches** Repository erstellen, z. B. `level30-ar`.
2. In das Repository den **Inhalt** des entpackten Projektordners hochladen (index.html, style.css, app.js, README.md, assets/). `index.html` muss direkt auf der obersten Repository-Ebene liegen. Alle GLB- und USDZ-Dateien liegen unter dem GitHub-Web-Upload-Limit von 25 MiB pro Datei.
3. Unter Settings → Pages → Build and deployment `Deploy from a branch` wählen. Branch `main`, Ordner `/ (root)`, Save.
4. Sobald die Bereitstellung abgeschlossen ist, zeigt GitHub die HTTPS-Adresse an, etwa `https://DEIN-USERNAME.github.io/level30-ar/`.
5. Diese Adresse in die digitale Einladung einfügen. Vor dem Verschicken auf echten Smartphones testen.

**Privatsphäre:** Ein öffentliches Repository und die veröffentlichte Website machen die drei Avatar-Dateien öffentlich herunterladbar. Die `noindex`-Anweisung bittet Suchmaschinen, die Seite nicht zu indexieren; sie ist kein Zugriffsschutz. Verwende diese Option nur, wenn du damit einverstanden bist. Alternativ kann die statische Website auf einem bestehenden HTTPS-Webhosting veröffentlicht werden. Die Kamera-Vorschau verarbeitet das Kamerabild im Browser, nicht auf einem eigenen Server; die Anwendung enthält keine Upload- oder Tracking-Funktion. Die Bibliothek wird von einem externen CDN geladen. Beachte die Nutzungsbedingungen deiner generierten Meshy-Modelle.

## 3. Was die zwei Modi machen

- **Live Camera / Preview:** Kamera als Hintergrund, frei drehbarer 3D-Avatar und Pfeiltasten in der Website. Der Avatar ist NICHT räumlich am Fußboden verankert. Das ist eine Kamera-Vorschau.
- **Place in your room:** model-viewer startet auf kompatiblen Android-Geräten WebXR oder Scene Viewer und auf kompatiblen iPhones AR Quick Look. Die Kamera-Vorschau wird vorher beendet. Dort kannst du den ausgewählten Avatar auf dem Boden platzieren, bewegen und skalieren. Die eigenen Pfeile sind in diesem separaten AR-Modus nicht verfügbar; zum Wechseln zurück zur Website. Kamera bei Bedarf wieder einschalten.
- **3D View:** Funktioniert auch ohne Kameraberechtigung oder AR-fähiges Gerät.

Für iOS verwendet Version 3 die drei separat gelieferten USDZ-Dateien über `ios-src`. Damit wird die automatische GLB-zu-USDZ-Konvertierung umgangen. Apple Quick Look verwendet die im jeweiligen USDZ enthaltene Animation; der Animationsbutton der Website ändert nur die GLB-Animation, nicht die Animation im USDZ. Ob Quick Look die enthaltene Animation tatsächlich abspielt oder wiederholt, muss auf einem iPhone getestet werden.

## 4. Smartphone-Check vor dem Verschicken

- iPhone: HTTPS-Link direkt in Safari öffnen. START GAME, Kamera erlauben, alle drei Avatare und Animationen prüfen. PLACE IN YOUR ROOM starten, Boden erfassen, Figur platzieren, zurück zur Auswahl. Prüfen, ob Quick Look das Modell korrekt darstellt.
- Android: HTTPS-Link direkt in Chrome öffnen. Dieselben Schritte durchführen. Für räumliche AR muss das Gerät kompatibel sein und ggf. Google Play-Dienste für AR bereits installiert/aktualisiert haben. Die Website selbst benötigt keine Installation.
- Ohne Kamera: Berechtigung verweigern oder Ohne Kamera starten. Die 3D-Auswahl soll weiter funktionieren.
- Bei Messenger-internen Browsern den Link in Safari/Chrome öffnen. Normales HTTP über eine lokale Netzwerk-IP reicht für Kamerazugriff meist nicht aus.
- Bei langsamem Internet warten: die drei GLBs sind insgesamt rund 33 MiB groß; sie werden nacheinander bei Auswahl geladen, nicht alle gleichzeitig. Die mitgelieferten GLB-Dateien wurden unverändert übernommen.

## 5. Projektstruktur

```
level30-ar/
  index.html         Startscreen, 3D-Viewer und UI
  style.css          Retro-Gaming-Design, responsive Layouts
  app.js             Kamera, Charakterauswahl, Animationen, AR-Start
  assets/
    mario.glb        Cheer_with_Both_Hands, Checkout_Gesture, Walking, Running
    doodle.glb       Big_Wave_Hello, Idle, Idle_10, Idle_12, Idle_4, Idle_5, Running, Walking
    uno.glb          Wave_One_Hand, Idle, Running, Walking
    mario.usdz       iOS Quick Look
    doodle.usdz      iOS Quick Look
    uno.usdz         iOS Quick Look
  README.md          diese Anleitung
```

Texte und Titel stehen in `index.html`; Charakterdaten und Animationsnamen in `app.js`; Farben in `style.css` unter `:root`. Es sind keine Partyadresse, Uhrzeit oder RSVP-Daten hinterlegt, da diese nicht vorgegeben wurden.

## Update 2 – neue Animationen

Doodle Jump startet mit Big_Wave_Hello, UNO mit Wave_One_Hand. Alle enthaltenen Idle- und Laufanimationen sind weiterhin über den Animationsbutton erreichbar. Mario bleibt unverändert. Die neuen GLB-Dateien wurden anhand übereinstimmender Textur-Hashes und Geometrie den Originalen zugeordnet. Für ein bestehendes Deployment genügen der Austausch von `assets/doodle.glb`, `assets/uno.glb`, `app.js`, `index.html` und optional `README.md`. Die aktualisierten GLBs und die JavaScript-Datei verwenden Versionsparameter gegen alte Browser-Caches.

## Update 3 – separate iOS-AR-Modelle

Die USDZ-Dateien wurden anhand der exakt übereinstimmenden Basisfarbtexturen zugeordnet: Mario = animate-3.usdz, Doodle Jump = animate.usdz, UNO = animate-2.usdz. Die Dateien wurden unverändert übernommen. ZIP-Integrität, unkomprimierte Einträge und 64-Byte-Ausrichtung wurden geprüft. Die Animationstracks und ihre Wiedergabe in Quick Look konnten nicht vollständig validiert werden.

Für das bestehende Repository nadxpix/level30-ar bleibt die bisherige verschachtelte Struktur erhalten: Im Repository den Unterordner `level30-ar` öffnen. Dort `index.html`, `app.js` und optional `README.md` durch die neuen Dateien ersetzen; die drei USDZ-Dateien in den vorhandenen Ordner `assets/` hochladen. Alternativ alle Inhalte des Update-Ordners (nicht den Ordner selbst) an dieser Stelle hochladen. Die vorhandenen GLBs und style.css bleiben unverändert. Nach dem erfolgreichen Pages-Deployment ist die Adresse weiterhin https://nadxpix.github.io/level30-ar/level30-ar/.

## 6. Prüfstatus

- Alle drei GLB-Dateien wurden strukturell geprüft: glTF 2.0, jeweils ein Skin/Rig, eingebettete Texturen und die oben genannten Animationen.
- In der ersten Version: JavaScript-Syntax geprüft. UI-Logik (Auswahl in beide Richtungen, Animationen, Kamera an/aus, Rückkehr zum Start und AR-Aufruf) und mobile Layouts in Chromium mit simulierter 3D-Komponente und simuliertem Kamerastream getestet.
- Update 2: GLB-Animationsnamen gegen die Auswahlliste geprüft; die aktualisierten Animationen wurden nicht visuell im Browser getestet.
- Die Testumgebung konnte das CDN nicht erreichen und keine echte Smartphone-AR-Sitzung ausführen. Echtes 3D-Rendering, Materialdarstellung, Quick Look und WebXR müssen deshalb auf deinem Gerät getestet werden. Version 3 wurde hier vorbereitet, aber noch nicht im bestehenden Repository veröffentlicht.

Dokumentation: https://modelviewer.dev/ und https://modelviewer.dev/examples/augmentedreality/
