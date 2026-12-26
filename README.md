# Quiete per iOS e Android

App per il benessere interiore, laica e aperta a tutti: meteo delle emozioni, respiro guidato, musica rilassante e diario privato. Per web, iOS e Android.

App costruita con Capacitor 8 a partire dalla versione web.

## Cartelle

- `src/`: la pagina dell'app (`index.html`) e le funzioni del telefono (`native.js`). **Si modifica qui.**
- `android/`, `ios/`: i progetti nativi.
- `www/`: generata da `npm run build`, da non modificare.
- `web/`: la web app, pubblicata con GitHub Pages dal flusso `Pubblica la web app`.

## Avvio

Servono Node 22 o più recente. Per Android serve Android Studio; per iOS un Mac con Xcode 26 o più recente.

```bash
npm ci
```

```bash
npm run android
```

```bash
npm run ios
```

## Senza computer adatto

Caricando questa cartella in un repository GitHub, il flusso `Compila Quiete`
prepara un APK di prova per Android e controlla che il progetto iOS compili.
**Questo flusso non è ancora stato eseguito.**

## Da provare su un telefono vero

- [ ] Il promemoria arriva all'ora scelta, anche dopo il riavvio.
- [ ] Diario e umore restano dopo la chiusura dell'app.
- [ ] La musica si sente con iPhone in silenzioso.
- [ ] I numeri in "Aiuto ora" aprono il telefono.
- [ ] Le parti in alto e in basso non finiscono sotto la tacca o la barra di sistema.

La musica a schermo spento **non è gestita**.

## Prima di pubblicare

- [ ] Verificare sui siti ufficiali i numeri 112, 02 2327 2327, 19696 e 1522 e gli orari.
- [ ] Cambiare l'identificativo `app.quiete.benessere` se ne vuoi uno tuo (in `capacitor.config.json`, `android/app/build.gradle` e in Xcode). Dopo la pubblicazione non si può più cambiare.
- [ ] Controllare che il nome "Quiete" sia disponibile negli store.
- [ ] Completare `PRIVACY.md` e pubblicarla a un indirizzo web.
- [ ] Account Apple Developer e Google Play, firma delle app, schermate per gli store.
- [ ] Compilare le dichiarazioni su dati e salute richieste dagli store.
