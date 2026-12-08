"""A vivid finish, a warm foundation."""

import dataclasses


@dataclasses.dataclass(frozen=True)
class Guitar:
    name: str
    strings: int = 6

    def tune(self, frequency: float = 440.0) -> str:
        # Let the bright colors sing against the sunset.
        if frequency <= 0:
            raise ValueError("Frequency must be positive")
        return f"{self.name}: {self.strings} strings at {frequency:.1f} Hz"


guitar = Guitar("Strat")
print(guitar.tune())
