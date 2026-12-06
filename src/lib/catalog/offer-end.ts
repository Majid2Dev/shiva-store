const persian = new Intl.DateTimeFormat('en-u-ca-persian-nu-latn', {
  timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric',
});

function persianDay(timestamp: number) {
  const parts = persian.formatToParts(timestamp);
  const number = (name: string) => Number(parts.find(part => part.type === name)?.value);
  return number('year') * 10000 + number('month') * 100 + number('day');
}

export function readOfferEnd(value: string) {
  if (/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/i.test(value)) {
    const timestamp = Date.parse(value);
    return Number.isFinite(timestamp) ? timestamp : undefined;
  }

  const match = /^(\d{4})\/(\d{2})\/(\d{2}) (\d{2}:\d{2}:\d{2}(?:\.\d{1,7})?) ([+-]\d{2}:\d{2})$/.exec(value);
  if (!match) return;
  const [, year, month, day, time, offset] = match;
  const target = Number(year + month + day);
  const oneDay = 86_400_000;
  let lower = Date.UTC(Number(year) + 621, 0, 1) / oneDay;
  let upper = Date.UTC(Number(year) + 623, 0, 1) / oneDay;
  while (lower <= upper) {
    const middle = Math.floor((lower + upper) / 2);
    const timestamp = middle * oneDay;
    const candidate = persianDay(timestamp);
    if (candidate === target) {
      const result = Date.parse(new Date(timestamp).toISOString().slice(0, 10) + 'T' + time + offset);
      return Number.isFinite(result) ? result : undefined;
    }
    if (candidate < target) lower = middle + 1;
    else upper = middle - 1;
  }
}
