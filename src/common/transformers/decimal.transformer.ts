import { ValueTransformer } from 'typeorm';

// Postgres devuelve las columnas numeric/decimal como string a través de
// node-postgres. Este transformer las expone como number en la aplicación.
export class DecimalTransformer implements ValueTransformer {
  to(value?: number | null): number | null | undefined {
    return value;
  }

  from(value?: string | null): number | null | undefined {
    if (value === null || value === undefined) {
      return value;
    }
    return parseFloat(value);
  }
}
