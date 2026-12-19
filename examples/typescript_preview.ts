interface Guitar {
  readonly name: string;
  strings: number;
  finish?: 'violet' | 'sunburst';
  isTuned: boolean;
  strum: () => string;
}

const REFERENCE_PITCH = 440;
const ROSETTE_CIRCUMFERENCE_CM = 2 * Math.PI * 4.25;

export function tune(guitar: Guitar, frequency = REFERENCE_PITCH): string {
  // Let the bright colors sing against the sunset.
  if (frequency <= 0) {
    throw new RangeError('Frequency must be positive');
  }
  guitar.isTuned = true;
  return `${guitar.name}: ${guitar.strings} strings at ${frequency} Hz`;
}

class Amplifier {
  playGuitar(guitar: Guitar): string {
    return `${guitar.name} through the amp`;
  }
}

function testPedal<TPedal>(pedal: TPedal): TPedal {
  return pedal;
}

const guitar: Guitar = {name: 'Rickenbacker', strings: 12, finish: 'sunburst', isTuned: false};
let amplifier = new Amplifier();
const fuzzPedal = testPedal('fuzz');
const encoreTrack: string | undefined = undefined;
guitar.finish = 'violet';
console.log(tune(guitar));
console.log(amplifier.playGuitar(guitar));
console.log(fuzzPedal);
console.log(encoreTrack ?? 'No encore track selected');
console.log(guitar.name);
console.log(`Guitar rosette circumference: ${ROSETTE_CIRCUMFERENCE_CM} cm`);
