# Teestübchen

Tee-Adventskalender-Website: 24 Türchen zum Bewerten, ab dem 24.12. schaltet sich das „Tee Wrapped 2026" frei.

## Entwicklung

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deploy läuft automatisch über GitHub Actions bei jedem Push auf `main` (siehe `.github/workflows/deploy.yml`).

## Einrichtung (einmalig)

### 1. GitHub Pages aktivieren

In den Repo-Settings unter **Settings → Pages** die Quelle auf **„GitHub Actions"** stellen. Ohne diesen Schritt läuft der Workflow zwar durch, aber die Seite ist nicht erreichbar.

### 2. Fine-grained Token erstellen

Für die Person, die bewertet (Schreibzugriff auf die Bewertungsdaten):

1. GitHub → Profilbild → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**
2. **Repository access:** nur dieses eine Repo (`teestuebchen`) auswählen
3. **Permissions:** unter „Repository permissions" → **Contents** → **Read and write**
4. **Expiration:** z. B. 3 Monate reicht bis weit nach dem 24.12.
5. Token generieren, kopieren und auf einem sicheren Weg übergeben (z. B. Signal/WhatsApp) – nicht per unverschlüsselter Mail, nicht im Repo/Code

### 3. Token auf der Seite hinterlegen

Oben rechts auf das Schlüssel-Icon tippen, Token einfügen, Speichern. Das Icon wird grün, sobald ein Token hinterlegt ist. Danach lassen sich Türchen bewerten – ohne Token bleibt die Seite nur ansehbar.
