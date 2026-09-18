from pathlib import Path

p = Path(__file__).resolve().parents[1] / "lib/i18n/dictionaries/te.ts"
lines = p.read_text(encoding="utf-8").splitlines()

start = next(i for i, line in enumerate(lines) if line.startswith("  leadPanel:"))
end = next(i for i, line in enumerate(lines) if line.startswith("  footer:"))

lead = [
    "  leadPanel: {",
    '    eyebrow: "Get in touch",',
    '    title: "List a plot, stay or ad — we reply in two working days",',
    "    description:",
    '      "Buyers and travellers already search this site for Bhogapuram land, hotels near VTZ and airport facts. Send your enquiry here and we will come back to you.",',
    "    points: [",
    '      "Property and hotel listings checked before they go up",',
    '      "Advertising on pages people already read",',
    '      "Airport, land-price and stay questions answered by the editorial desk",',
    "    ],",
    '    callLabel: "Call now",',
    '    formTitle: "Send an enquiry",',
    "  },",
    "  mobileCta: {",
    '    call: "Call",',
    '    enquire: "Enquire",',
    "  },",
    "",
]

out = lines[:start] + lead + lines[end:]
text = "\n".join(out) + "\n"

phone_start = text.find('    phone: "')
city_start = text.find('    city: "')
if phone_start == -1 or city_start == -1:
    raise SystemExit(f"markers missing {phone_start} {city_start}")

phone = (
    '    phone: "ఫోన్ నంబర్",\n'
    '    phoneHint: "WhatsApp numbers work. We call back on listing and site-visit enquiries.",\n'
    '    compactPlaceholder: "Tell us briefly — a plot, a stay, an advertisement, or a question.",\n'
    '    sendCompact: "Send enquiry",\n'
    '    city: "'
)
# keep the original city value after the quote
city_line_end = text.find("\n", city_start)
city_value = text[city_start + len('    city: "') : city_line_end]
text = text[:phone_start] + phone + city_value + text[city_line_end:]

p.write_text(text, encoding="utf-8")
print("ok", start, end)
