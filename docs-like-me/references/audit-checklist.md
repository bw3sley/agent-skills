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

## 2. Rules

- [ ] Sample real files for each rule. Report rules most of the code ignores.
- [ ] Rules for missing tools are removed or marked as planned, such as tests without a test runner
- [ ] Code examples would work with the installed versions

## 3. Leftovers

- [ ] No product names, labels, or examples from another project
- [ ] No reference to deleted prototypes or finished migrations, unless the rule still helps
- [ ] No unfinished placeholders

## 4. Structure

- [ ] `CLAUDE.md` imports the root file with `@AGENTS.md`
- [ ] Folder guides are listed in the root file
- [ ] The same rule is not repeated or contradicted in two docs
- [ ] Folders with real local rules have a guide, and trivial folders do not (see the folder structure reference)

## 5. Conventions

- [ ] Compare with the conventions reference. List differences as suggestions, not errors.

## Report

Group findings in this order:

1. **Wrong:** a description that does not match the repository, a rule that most of the code clearly ignores, or a doc that does not work, such as a `CLAUDE.md` without the import.
2. **Decide:** a rule and the code disagree, and the code does not clearly follow one side.
3. **Code issues:** the rule is still right, and a few files break it.
4. **Suggested:** missing or different from the conventions.

Say what you could not verify. If a group is empty, leave it out.
