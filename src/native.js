import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { LocalNotifications } from '@capacitor/local-notifications';

const KEYS = ['moods', 'diary', 'draft', 'reminder', 'energy', 'card', 'calm'];
const REMINDER_ID = 1;

if (Capacitor.isNativePlatform()) {
  window.QuieteNative = {
    // Il sistema può svuotare localStorage: la copia buona è in Preferences.
    async restore() {
      for (const key of KEYS) {
        const { value } = await Preferences.get({ key });
        if (value !== null) localStorage.setItem('quiete.' + key, value);
      }
    },
    persist(key, value) {
      Preferences.set({ key, value }).catch((e) => console.error('Salvataggio non riuscito', e));
    },
    async setReminder(time) {
      await LocalNotifications.cancel({ notifications: [{ id: REMINDER_ID }] });
      if (!time) return true;
      const { display } = await LocalNotifications.requestPermissions();
      if (display !== 'granted') return false;
      const [hour, minute] = time.split(':').map(Number);
      await LocalNotifications.schedule({
        notifications: [{
          id: REMINDER_ID,
          title: 'Quiete',
          body: 'Un momento per te?',
          schedule: { on: { hour, minute }, allowWhileIdle: true },
        }],
      });
      return true;
    },
  };
}
