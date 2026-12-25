# MathSeeds

**[Current questions](INDEX.md#active) · [Answers and proofs](INDEX.md#answered) · [Download the latest explorer](https://raw.githubusercontent.com/qeva-org/mathseeds/main/index.html)**

Save index.html and open it in a browser to filter by assumptions or compare bounds. The [hosted explorer](https://qeva-mathseeds.kalamangaraiwa.chatgpt.site) is deployed separately and can lag behind this index.

A public archive of mathematical starting points, founded by [Pakin (@Pakin-m)](https://github.com/Pakin-m).

Take a definition, test a small case, change an axiom, or build a theory of your own. Anyone can work on any seed. No reservations or permission requests needed.

[Propose a seed](CONTRIBUTING.md) · [Copy the template](TEMPLATE.md)

## Three places to start

- [Diagonal flips](seeds/000/MS000016.md) — Can every vertex track its target to within two diagonals at once?
- [Parity and words](seeds/000/MS000013.md) — A classification of collisions using quadratically many tests.
- [Graphs after deletion](seeds/000/MS000014.md) — What fraction of the vertices can disappear while every distance survives?

## How many distances can one point see?

A **pin** is a point from which you measure distances. These questions build on the sharp pinned Erdős problem. A yes to 3 implies 2, and a yes to 2 implies 1. The fourth asks for an exact rate. The order records mathematical implications, with no claim about solver performance.

1. [One pin](seeds/000/MS000017.md) · Must some point see at least a constant times n / √(log n) distinct distances?
2. [Prescribed pins](seeds/000/MS000018.md) · What if someone else picks the observers, possibly outside the target set?
3. [All ranks together](seeds/000/MS000019.md) · Can the distance counts be small at many scales at once? Bounding one rank at a time loses a logarithmic factor.
4. [Rare pins](seeds/000/MS000020.md) · How quickly does the guarantee weaken for the bottom fraction of observers? A construction using number fields gives a power upper bound.

## What changes when you shuffle a prime walk?

Step up on nonzero squares modulo a prime and down on nonsquares. The counts balance exactly. Shuffling preserves that balance.

- [Where the response goes](seeds/000/MS000034.md) · How many phases share the peak? A uniform shuffle gives a limiting mean of 12 for the weighted count.
- [What keeps a pulse in place](seeds/000/MS000035.md) · A nonlinear system splits into two stable responses as its gain crosses zero. Can the arithmetic order sustain a pulse at a prescribed phase with a weaker restoring term than a shuffle needs?

## What belongs here

Each seed starts from explicit rules, gives a checkable example and asks one precise question. You should be able to read it without installing anything or reading another seed. A question here may have a known answer. Please send earlier references.

Use issues for discussion and pull requests for corrections, citations or new seeds. Keep full proofs, applications, software and long investigations in your own project. Send a link back so readers can follow the idea.

## Credit

If a seed inspired your work, please cite its author, title, MathSeeds ID and a permanent link to the version you read. Credit any earlier sources directly. Inspiration alone carries no expectation of coauthorship.

The original writing in this archive is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). When sharing or adapting covered material, give appropriate credit, link the license and indicate any changes.

