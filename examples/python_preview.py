"""A vivid finish, a warm foundation."""

import dataclasses
from enum import Enum


@dataclasses.dataclass(frozen=True)
class Guitar:
    name: str
    strings: int = 6

    def tune(self, frequency: float = 440.0) -> str:
        # Let the bright colors sing against the sunset.
        if frequency <= 0:
            raise ValueError("Frequency must be positive")
        tune_msg = f"{self.name}: {self.strings} strings at {frequency:.1f} Hz"
        return tune_msg


class AmpTone(Enum):
    CLEAN = "clean"
    OVERDRIVE = "overdrive"
    FUZZ = "fuzz"


guitar = Guitar("Strat")
print(guitar.tune())
favorite_tone = AmpTone.OVERDRIVE
print(f"{guitar.name} through {favorite_tone.value}")
encore_track: str | None = None
print(encore_track if encore_track is not None else "No encore track selected")
