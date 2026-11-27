#!/usr/bin/env python3
"""EPC CLI - Embankment Preservation Coalition management tool."""

import click

from .cc import cc
from .dns import dns


@click.group()
def cli():
    """EPC management CLI."""
    pass


cli.add_command(cc)
cli.add_command(dns)


if __name__ == "__main__":
    cli()
