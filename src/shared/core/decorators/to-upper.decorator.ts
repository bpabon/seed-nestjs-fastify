import { Transform } from 'class-transformer';

export const ToUpper = (locale: string = 'es-CO') =>
  Transform(
    ({ value }) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      if (typeof value !== 'string') return value;
      return value.trim().toLocaleUpperCase(locale);
    },
    { toClassOnly: true },
  );
