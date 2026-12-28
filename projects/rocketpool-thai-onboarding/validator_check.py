"""A neutral learning questionnaire; it does not assess node eligibility."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Callable


@dataclass
class Answers:
    ram_gb: float
    storage_tb: float


def collect_answers(input_fn: Callable[[str], str] = input,
                    output_fn: Callable[[str], None] = print) -> Answers | None:
    output_fn("Rocket Pool learning questionnaire (unofficial)")
    output_fn("This records your answers only; it cannot determine hardware suitability.")
    output_fn("Check current requirements at https://docs.rocketpool.net/")
    try:
        ram = float(input_fn("Installed RAM (GB): "))
        storage = float(input_fn("Available SSD storage (TB): "))
    except (ValueError, EOFError):
        output_fn("Please enter valid numeric values.")
        return None

    if ram < 0 or storage < 0:
        output_fn("Values cannot be negative.")
        return None

    output_fn(f"Recorded: RAM={ram:g} GB; SSD={storage:g} TB.")
    output_fn("No pass/fail result is provided. Compare your system with the current official guide.")
    return Answers(ram_gb=ram, storage_tb=storage)


def main() -> None:
    collect_answers()


if __name__ == "__main__":
    main()
