from dataclasses import dataclass
from typing import Callable


@dataclass
class Pipeline:
    """Simple pipeline for sequential data transformations."""

    steps: list[Callable]

    def run(self, data):
        result = data
        for step in self.steps:
            result = step(result)
        return result


# Usage
pipeline = Pipeline([
    lambda x: x.strip(),
    lambda x: x.lower(),
    lambda x: x.replace(" ", "_"),
])

cleaned = pipeline.run("  Hello World  ")  # "hello_world"
