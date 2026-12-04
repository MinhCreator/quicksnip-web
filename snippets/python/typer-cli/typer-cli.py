import typer
from typing import Optional

app = typer.Typer()


@app.command()
def greet(
    name: str,
    greeting: str = typer.Option("Hello", "--greeting", "-g"),
    count: int = typer.Option(1, "--count", "-c"),
):
    """Greet a person."""
    for _ in range(count):
        print(f"{greeting}, {name}!")


@app.command()
def serve(
    port: int = typer.Option(8080, help="Port to run on"),
    debug: bool = typer.Option(False, help="Enable debug mode"),
):
    """Start the API server."""
    print(f"Starting server on port {port} (debug={'on' if debug else 'off'})")


if __name__ == "__main__":
    app()
