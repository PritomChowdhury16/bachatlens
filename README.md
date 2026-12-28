# BachatLens

Sarvam Year-End Hackathon, Track 03: Save More Money.

Upload a bill or statement to find possible duplicate charges and subscriptions, with the matching lines as proof. Log expenses by voice.

## Sarvam products
- **Document AI**: reads line items from PDF, JPG or PNG
- **Dictate**: turns a voice note (up to 30 seconds) into text
- **Sarvam 105B**: explains flags in Bengali and turns voice text into expense entries

Totals and duplicate checks are done in code, not by the model.

## Run
Needs Node.js 22.9 or later and a Sarvam API key.

```bash
git clone https://github.com/PritomChowdhury16/bachatlens
cd bachatlens
npm install
```
Create a `.env` file:
```
SARVAM_API_KEY=your_key
```
```bash
npm start
```
Open http://localhost:3000 and try `sample-statement.png` (test data).
Live demo: https://bachatlens.onrender.com

## Limits
- Flags are suggestions; check them against your statement.
- Voice entries are not saved after a page reload.
- Uploads are sent to Sarvam APIs. Uploaded files are deleted from the server after each audit.
