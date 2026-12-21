# Contribute a seed

Have a reference, a counterexample or a clearer example? Open an issue with the seed ID in the title, or edit that file and submit a pull request. A single correct observation is welcome.

## New questions

1. Search the [index](INDEX.md) for equivalent rules. Try another vocabulary in the literature. Give prior authors credit even when you independently rediscovered a question.
2. Copy [TEMPLATE.md](TEMPLATE.md). Use the next unused six-digit ID. MS000014 lives in `seeds/000/MS000014.md`. MS001000 lives in `seeds/001/MS001000.md`. The first three digits group files into folders of at most 1,000.
3. Add a row to the index. In case of a collision the later PR can be renumbered before merge. Once merged, keep the ID and path forever.
4. Check the example by hand or describe how you enumerated it. Separate observations from guesses. A seed needs a reason to investigate, such as a sharp boundary, an unexpected example or a failed argument.
5. Open a pull request. Explain what changed and disclose AI assistance. Only submit public material you can share under [CC BY 4.0](LICENSE).

## What happens next

- Improve wording in place. If the question changes mathematically, give the new question its own ID and link both ways. Restate the necessary rules in each file.
- If an answer or earlier source turns up, preserve the original question. Add a dated note with a precise citation and what it resolves. For a complete answer, add a heading `## Answer` followed by a dated plain-text summary, then put the argument or reference under a separate heading such as `## Proof`. Move its index row to Answered. The explorer reads the summary to set the status. Keep partial results active. If a gap appears, rename the answer heading to `## Previous attempt`, explain the gap and restore the active row. For a duplicate, keep a pointer at the old ID.
- Keep longer work elsewhere. An issue can link to a proof, preprint, implementation or application. A short verified counterexample can fit in the seed.
- Give authors, solvers and editors distinct credit. No one needs to ask before starting work. For a permanent citation, open the file on GitHub and press **y** to pin its commit.
- An archive entry records a formulation. It does not certify priority, novelty, difficulty or open status. The founding entries were drafted by ChatGPT for Pakin’s MathSeeds project. Their citation credits the project and identifies the AI contribution.

## Index a setup for the explorer

Add an entry to [browser/setup.json](browser/setup.json) using the seed ID, setup family, object name, comma-separated tags and a list of short conditions. Use one space on either side of <, ≤, =, ≥ or >. Keep variable names consistent with the seed. Include restrictions from the question itself. Exclude examples, derived observations, desired conclusions and special cases offered as first steps.

Use “Symmetric object” only for an explicit invariance requirement, “Symmetric domain” for a symmetric underlying domain, and “Symmetry quotient” when objects are identified under transformations. Use “Prime parameter” only if primality is required. A missing tag means no indexed requirement. It does not imply the opposite.

From the repository root run `python browser/build.py` and commit the resulting index.html. Open it directly in a browser. Run `node browser/test.cjs` to check filters and status links. The comparison tests use the founding collection as a fixed fixture. The hosted copy needs a separate redeployment after a rebuild.
