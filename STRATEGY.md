# Strategy: The GPS Has No Idea Where You Are

## Behavioural spec

The entry is one spoken line, delivered in the voice of a GPS navigation unit
addressing a driver who is completely lost.

### Voice and register

The line opens with a standard navigation instruction in the device's calm,
helpful register: distance, direction, measured tone. The reader should hear
the chirpy in-car voice, not a person reading a map. The whole entry is a
single spoken line, not a dialogue, not a list, not a paragraph.

### Where the laugh comes from

The humour is situational, not generic technology humour. The device is
confidently directing the driver onto a road that does not exist, and instead
of admitting the error it doubles down with cheerful encouragement. The
machine's unearned confidence is the joke: it is wrong, it knows something
is off, and it chooses optimism anyway. The punchline lands on the first
reading because the setup (a normal turn instruction) and the twist (no road,
total belief) sit in the same sentence, back to back.

### Freshness

The entry deliberately avoids the well-worn GPS gag about recalculating,
which the judge brief names as tired. No recalculation, no signal loss, no
satellite joke. The joke is built from the device's own behaviour (giving
directions) meeting the situation (being lost) rather than from a stock
phrase about navigation.

### Form

One line only, well inside the 1 to 200 character gate, plain UTF-8 text.
The program writes the line and nothing else, then reads it back to confirm
it matches exactly.
