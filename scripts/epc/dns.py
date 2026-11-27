"""Cloudflare DNS commands for the `embankment.org` zone."""

import os
import sys

import click
import requests

ZONE = "embankment.org"
API = "https://api.cloudflare.com/client/v4"

err = lambda *a: click.echo(" ".join(map(str, a)), err=True)


def call(method, path, **kw):
    r = requests.request(method, f"{API}{path}", headers={"Authorization": f"Bearer {os.environ['CLOUDFLARE_API_TOKEN']}"}, **kw)
    body = r.json()
    if not body.get("success"):
        raise click.ClickException(f"{method} {path}: {body.get('errors')}")
    return body["result"]


def zone_id():
    return call("GET", "/zones", params={"name": ZONE})[0]["id"]


def records(zid):
    return call("GET", f"/zones/{zid}/dns_records", params={"per_page": 500})


def fqdn(name):
    return ZONE if name in ("@", ZONE) else name if name.endswith(f".{ZONE}") else f"{name}.{ZONE}"


def fmt(r):
    prio = f" (prio {r['priority']})" if "priority" in r else ""
    proxied = " [proxied]" if r.get("proxied") else ""
    return f"{r['type']:6} {r['name']:32} {r['content']}{prio}{proxied}"


@click.group()
def dns():
    """Cloudflare DNS for embankment.org (needs `CLOUDFLARE_API_TOKEN`)."""


@dns.command("list")
def list_records():
    """List the zone's DNS records."""
    for r in sorted(records(zone_id()), key=lambda r: (r["name"], r["type"])):
        click.echo(fmt(r))


@dns.command("rm")
@click.option("-n", "--dry-run", is_flag=True, help="Show what would be deleted")
@click.option("-t", "--type", "typ", help="Only records of this type (A, CNAME, …)")
@click.argument("names", nargs=-1, required=True)
def rm(dry_run, typ, names):
    """Delete all records with the given NAMES (`@` = apex, `*` = wildcard)."""
    zid = zone_id()
    want = {fqdn(n) for n in names}
    matched = [r for r in records(zid) if r["name"] in want and (not typ or r["type"] == typ.upper())]
    missing = want - {r["name"] for r in matched}
    if missing:
        err("no matching records:", ", ".join(sorted(missing)))
    for r in matched:
        if dry_run:
            click.echo(f"would delete {fmt(r)}")
        else:
            call("DELETE", f"/zones/{zid}/dns_records/{r['id']}")
            click.echo(f"deleted {fmt(r)}")
    if missing:
        sys.exit(1)
