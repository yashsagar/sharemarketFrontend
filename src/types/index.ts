export type NestedKeys<T, Prev extends string = ""> = {
  [K in keyof T]: T[K] extends string
    ? `${Prev}${K & string}`
    : NestedKeys<T[K], `${Prev}${K & string}.`>;
}[keyof T];
