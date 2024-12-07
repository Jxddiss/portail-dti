import resourceFr from './resource.fr';

type ResourceKeys<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? `${K}.${ResourceKeys<T[K]>}` | K
          : K
        : never;
    }[keyof T]
  : never;

type I18nKeys = ResourceKeys<typeof resourceFr>;

export function i18nKey<K extends I18nKeys>(key: K): K {
  return key;
}
