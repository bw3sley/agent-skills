# Audit checklist

## 1. Facts

Compare each claim with the repository:

- [ ] Paths and file trees exist, including the names of the docs themselves
- [ ] Commands exist in `package.json` and do what the doc says
- [ ] Libraries, versions, and import paths match the dependencies and the real imports
- [ ] Environment variables are read somewhere in the code
- [ ] Aliases match the config files
- [ ] Tokens, fonts, and radius values in `DESIGN.md` match the CSS
- [ ] Tables, routes, and error codes match the code
- [ ] In an API, the routes table is complete and the steps to create a table, add a route and write a test exist and still work

## 2. Rules

- [ ] Sample real files for each rule. Report rules most of the code ignores.
- [ ] Rules for missing tools are removed or marked as planned, such as tests without a test runner
- [ ] Code examples would work with the installed versions

## 3. Leftovers

- [ ] No product names, labels, or examples from another project
- [ ] No reference to deleted prototypes or finished migrations, unless the rule still helps
- [ ] No unfinished placeholders

## 4. Structure

- [ ] Each `CLAUDE.md` imports the `AGENTS.md` next to it with `@AGENTS.md`
- [ ] In a monorepo, every part is in the root table, and each part's own rules are in its own file
- [ ] Folder guides are listed in the root file
- [ ] The same rule is not repeated or contradicted in two docs
- [ ] Folders with real local rules have a guide, and trivial folders do not (see "When a folder gets its own guide" in SKILL.md)

## 5. Conventions

- [ ] Compare with the conventions reference and the ones that match the project. List a difference only when the project is inconsistent about it or the user asked to adopt the conventions. A consistent local choice is not a finding.

## Report

Write it in the user's language. Within each group, put what would mislead an agent today first and wording problems last. Group findings in this order:

1. **Wrong:** a description that does not match the repository, a rule that most of the code clearly ignores, or a doc that does not work, such as a `CLAUDE.md` without the import.
2. **Decide:** a rule and the code disagree, and the code does not clearly follow one side.
3. **Code issues:** the rule is still right and a few files break it, or a bug you came across.
4. **Suggested:** missing or different from the conventions.

Say what you could not verify. If a group is empty, leave it out.
