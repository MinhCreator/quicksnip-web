import click


@click.group()
def cli():
    """CLI tool for managing the application."""
    pass


@cli.command()
@click.argument("name")
@click.option("--greeting", "-g", default="Hello", help="Greeting to use")
@click.option("--count", "-c", default=1, type=int, help="Number of times to greet")
def greet(name: str, greeting: str, count: int) -> None:
    """Greet a person."""
    for _ in range(count):
        click.echo(f"{greeting}, {name}!")


@cli.command()
@click.option("--port", "-p", default=8080, type=int, help="Port to run on")
@click.option("--debug", is_flag=True, help="Enable debug mode")
def serve(port: int, debug: bool) -> None:
    """Start the API server."""
    click.echo(f"Starting server on port {port} (debug={'on' if debug else 'off'})")


if __name__ == "__main__":
    cli()
# python app.py greet Alice --greeting "Hi" --count 3
# python app.py serve --port 3000 --debug
