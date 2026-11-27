#!/usr/bin/env python3
"""Generate MonoYou folder icon themes from a local Papirus installation."""

import argparse
import configparser
import html
import re
import shutil
from pathlib import Path
import xml.etree.ElementTree as ET

SVG = "{http://www.w3.org/2000/svg}"
ET.register_namespace("", SVG[1:-1])
VARIANTS = ("neutral", "cold", "warm")
ROLES = {"text", "subtext", "overlay2", "overlay0", "base"}
PAINTS = {
    "#8e8e8e": "subtext",
    "#727272": "overlay2",
    "#e4e4e4": "text",
    "#ffffff": "text",
    "#323232": "overlay0",
}
PREVIEW = ("folder", "folder-open", "user-home", "user-desktop", "folder-documents", "folder-download",
           "folder-music", "folder-pictures", "folder-videos")


def read_palette(path):
    """Read the indented hex scalars in the repository's colors mapping."""
    colors = {}
    in_colors = False
    for line in path.read_text(encoding="utf-8").splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if not line[0].isspace():
            in_colors = line.strip() == "colors:"
        if in_colors:
            match = re.fullmatch(r"""\s+(\w+):\s*(["'])(#[0-9a-fA-F]{6})\2\s*(?:#.*)?""", line)
            if match:
                colors[match[1]] = match[3]
    if missing := ROLES - colors.keys():
        raise ValueError(f"{path}: missing color roles {', '.join(sorted(missing))}")
    return colors


def recolor(source, colors, compact=False):
    root = ET.parse(source).getroot()
    paints = dict(PAINTS)
    if compact:
        paints.update(dict.fromkeys(("currentcolor", "#444444", "#1d344f"), "subtext"))
        for element in list(root):
            if element.tag == SVG + "defs":
                styles = list(element)
                if len(styles) == 1 and styles[0].tag == SVG + "style" and styles[0].get("id") == "current-color-scheme":
                    root.remove(element)

    for element in root.iter():
        if element.tag not in {SVG + tag for tag in ("svg", "path", "rect", "circle", "g")}:
            raise ValueError(f"{source}: unexpected SVG element {element.tag}")
        styles = dict(part.split(":", 1) for part in element.get("style", "").split(";") if part.strip())
        styles = {key.strip(): value.strip() for key, value in styles.items()}
        for attrs in (element.attrib, styles):
            for key in attrs.keys() & {"filter", "mask", "stop-color"}:
                raise ValueError(f"{source}: unexpected {key}")
            for key in attrs.keys() & {"fill", "stroke"}:
                value = attrs[key].lower()
                if value == "none":
                    continue
                if value not in paints:
                    raise ValueError(f"{source}: unexpected {key} {value}")
                attrs[key] = colors[paints[value]]
        if styles:
            element.set("style", ";".join(f"{key}:{value}" for key, value in styles.items()))
        if element.get("class") == "ColorScheme-Text":
            del element.attrib["class"]
    ET.indent(root, space=" ")
    return ET.tostring(root, encoding="unicode") + "\n"


def plan_sources(papirus, index):
    directories = {}
    for section in index.sections():
        if not section.endswith("/places"):
            continue
        places = papirus / section
        sources = {path.name: (path, False) for path in places.glob("folder-grey*.svg")
                   if path.stem == "folder-grey" or path.stem.startswith("folder-grey-")}
        if not sources:
            continue
        standard = {name.replace("folder-grey", "folder", 1): name for name in sources}
        if index[section].getint("Size") == 16:
            for path in places.glob("folder-*.svg"):
                if not path.is_symlink() and path.name != "folder-grey.svg":
                    # The colored 16 px swatches share the generic folder silhouette.
                    if (papirus / "48x48/places" / path.name).is_symlink() or path.name == "folder-open.svg":
                        generated = path.name.replace("folder-", "folder-grey-", 1)
                        sources[generated] = (path, True)
                        standard[path.name] = generated

        for place in ("home", "desktop"):
            name = f"user-{place}.svg"
            generated = f"folder-grey-{place}.svg"
            grey = places / f"user-grey-{place}.svg"
            compact = index[section].getint("Size") == 16
            source = places / name if compact else grey
            if generated not in sources and source.is_file():
                sources[generated] = (source, compact)
            if generated in sources:
                standard[name] = generated
                standard[f"folder-{place}.svg"] = name

        aliases = dict(standard)
        for path in places.glob("*.svg"):
            if not path.is_symlink() or not (path.name.startswith("folder-") or path.name == "inode-directory.svg"):
                continue
            if path.name in {"folder-home.svg", "folder-desktop.svg"} and path.name in standard:
                continue
            target = path.readlink().name
            if target in standard or target in aliases:
                aliases[path.name] = target

        # Resolve alias chains independent of directory iteration order.
        for path in places.glob("folder-*.svg"):
            if not path.is_symlink() or path.name in sources or path.name in standard:
                continue
            target = path.resolve().name
            for name, generated in standard.items():
                counterpart = places / name
                if counterpart.exists() and counterpart.resolve().name == target:
                    aliases[path.name] = generated
                    break
        aliases = {name: target for name, target in aliases.items()
                   if name not in sources and name != target
                   and not name.startswith(("folder-grey-", "folder-white-"))}
        directories[section] = sources, aliases
    if not directories:
        raise ValueError(f"{papirus}: no folder SVGs found")
    return directories


def write_theme(output, theme, index, sources, colors, papirus):
    config = configparser.ConfigParser(interpolation=None)
    config.optionxform = str
    config["Icon Theme"] = {
        "Name": theme,
        "Inherits": "Papirus-Dark",
        "FollowsColorScheme": "true",
        "Directories": ",".join(section for section in sources if "@" not in section),
        "ScaledDirectories": ",".join(section for section in sources if "@" in section),
    }
    # Validate all input SVGs before writing any files for this variant.
    recolored = {}
    for section, (files, _) in sources.items():
        config[section] = index[section]
        for name, (source, compact) in files.items():
            recolored[section, name] = recolor(source, colors, compact)
    for section, (files, aliases) in sources.items():
        directory = output / section
        directory.mkdir(parents=True, exist_ok=True)
        for name in sorted(files):
            path = directory / name
            if path.is_symlink():
                path.unlink()
            path.write_text(recolored[section, name], encoding="utf-8")
        for name, target in sorted(aliases.items()):
            path = directory / name
            path.unlink(missing_ok=True)
            path.symlink_to(target)
        for name in aliases:
            if not (directory / name).is_file():
                raise ValueError(f"{directory / name}: broken alias")
    with (output / "index.theme").open("w", encoding="utf-8") as stream:
        config.write(stream, space_around_delimiters=False)
    for name in ("LICENSE", "AUTHORS"):
        shutil.copyfile(papirus / name, output / name)


def write_preview(output, palettes):
    columns = []
    for variant, colors in palettes.items():
        theme = f"MonoYou-Folders-{variant.title()}"
        rows = []
        for name in PREVIEW:
            icons = []
            for size in (16, 24, 48):
                source = f"{theme}/{size}x{size}/places/{name}.svg"
                if (output / source).is_file():
                    icons.append(f'<img src="{source}" width="{size}" height="{size}" alt="{size} px">')
            rows.append(f'<div class="row"><span>{html.escape(name)}</span>{"".join(icons)}</div>')
        columns.append(f'<section style="background:{colors["base"]};color:{colors["text"]}">'
                       f'<h2>{variant.title()}</h2>{"".join(rows)}</section>')
    page = """<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>MonoYou folder icons</title>
<style>
body{margin:24px;background:#202020;color:#ddd;font:15px system-ui,sans-serif}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
section{padding:16px;border-radius:12px}
h1,h2{margin:0 0 12px}
.row{display:grid;grid-template-columns:1fr 22px 30px 48px;gap:8px;align-items:center;min-height:52px}
</style>
<h1>MonoYou folder icons</h1>
<main>
"""
    (output / "preview.html").write_text(page + "\n".join(columns) + "\n</main>\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--papirus", type=Path, default=Path("/usr/share/icons/Papirus"))
    parser.add_argument("--repo", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--output", type=Path, help="Output directory (defaults to icons/ in the repository)")
    args = parser.parse_args()
    output = args.output or args.repo / "icons"
    try:
        index = configparser.ConfigParser(interpolation=None)
        index.optionxform = str
        with (args.papirus / "index.theme").open(encoding="utf-8") as stream:
            index.read_file(stream)
        sources = plan_sources(args.papirus, index)
        palettes = {variant: read_palette(args.repo / "palettes" / variant / "palette.yaml")
                    for variant in VARIANTS}
        for variant, colors in palettes.items():
            theme = f"MonoYou-Folders-{variant.title()}"
            write_theme(output / theme, theme, index, sources, colors, args.papirus)
        write_preview(output, palettes)
    except (OSError, ValueError, ET.ParseError, configparser.Error) as error:
        parser.exit(1, f"{error}\n")


if __name__ == "__main__":
    main()
