import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeRepositoryInput } from "../../../server/extensions/repository";

const repository = "sample/team-skills";
const slug = "source-check";

for (const input of [
  "Sample/Team-Skills",
  "https://github.com/Sample/Team-Skills",
  "https://github.com/sample/team-skills.git",
  "https://github.com/sample/team-skills/",
  "https://github.com/sample/team-skills.git/?tab=readme",
  "https://github.com/sample/team-skills#readme",
  "https://skills.sh/sample/team-skills",
  "npx skills add sample/team-skills --skill source-check",
]) {
  test(`normalizeRepositoryInput accepts ${input}`, () => {
    assert.deepEqual(normalizeRepositoryInput(input), { repository });
  });
}

for (const input of [
  "https://github.com/sample/team-skills/tree/main/skills/source-check",
  "https://github.com/sample/team-skills/tree/main/skills/source-check?tab=readme",
  "https://github.com/sample/team-skills/blob/main/skills/source-check/SKILL.md",
  "https://github.com/sample/team-skills/blob/main/skills/source-check/SKILL.md?raw=true#example",
  "https://skills.sh/sample/team-skills/source-check",
]) {
  test(`normalizeRepositoryInput extracts the skill from ${input}`, () => {
    assert.deepEqual(normalizeRepositoryInput(input), { repository, slug });
  });
}

for (const input of [
  "http://github.com/sample/team-skills",
  "http://skills.sh/sample/team-skills/source-check",
  "npx skills add http://github.com/sample/team-skills",
  "javascript:alert(1)",
  "file:///sample/team-skills",
  "../team-skills",
  "sample/..",
  "https://github.com/sample/team-skills/tree/main/skills/../source-check",
  "https://github.com/sample/team-skills/blob/main/skills/%2e%2e/source-check/SKILL.md",
]) {
  test(`normalizeRepositoryInput rejects ${input}`, () => {
    assert.throws(() => normalizeRepositoryInput(input));
  });
}
