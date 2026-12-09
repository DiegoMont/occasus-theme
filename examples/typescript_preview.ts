interface Guitar {
  readonly name: string;
  strings: number;
  finish?: 'violet' | 'sunburst';
  strum: () => string;
}

const REFERENCE_PITCH = 440;

export function tune(guitar: Guitar, frequency = REFERENCE_PITCH): string {
  // Let the bright colors sing against the sunset.
  if (frequency <= 0) {
    throw new RangeError('Frequency must be positive');
  }

  return `${guitar.name}: ${guitar.strings} strings at ${frequency} Hz`;
}

const guitar: Guitar = {name: 'Rickenbacker', strings: 12, finish: 'sunburst'};
guitar.finish = 'violet';
console.log(tune(guitar));
console.log(guitar.name);
