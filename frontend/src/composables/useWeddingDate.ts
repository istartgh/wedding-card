import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { WEDDING_DATETIME } from '../config/wedding';

export function useWeddingDate() {
  const { locale } = useI18n();

  const date = computed(() => {
    const formatted = WEDDING_DATETIME.toLocaleDateString(locale.value, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: 'Asia/Shanghai',
    });
    return locale.value === 'ko' ? formatted.replace(/\. /g, '. ') : formatted;
  });

  const day = computed(() =>
    WEDDING_DATETIME.toLocaleDateString(locale.value, {
      weekday: 'long',
      timeZone: 'Asia/Shanghai',
    }),
  );

  const time = computed(() =>
    WEDDING_DATETIME.toLocaleTimeString(locale.value, {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Asia/Shanghai',
    }),
  );

  // Locale-independent `2027.01.01` for the more typographic entry designs.
  const numeric = computed(() => {
    const parts = new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: 'Asia/Shanghai',
    }).formatToParts(WEDDING_DATETIME);
    const part = (type: string) =>
      parts.find((item) => item.type === type)?.value ?? '';
    return `${part('year')}.${part('month')}.${part('day')}`;
  });

  return { date, day, time, numeric };
}
