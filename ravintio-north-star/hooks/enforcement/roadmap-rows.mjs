/**
 * Shared readers for plan/roadmap.md and plan/decisions.md (0000119, ADR-0089).
 * The loop-continue hook and the pack scripts import them, so one rule says which row is free.
 *
 * A row names the rows it needs in its Outcome cell, as in "(needs 0000118 and 0000119)". Each
 * seven-digit id in the brackets counts.
 * A decision is a "## D-001: {question}" section of plan/decisions.md. It waits while the text
 * after "**Answer:**" is empty.
 */

// The cells of a table row, with each escaped pipe restored.
export const cellsOf = (line) => line.trim().replace(/^\|/, "").split(/(?<!\\)\|/).map((c) => c.replace(/\\\|/g, "|").trim());

/** The roadmap rows in file order: { id, title, outcome, status, needs }. */
export function rowsOf(text) {
  return text.split(/\r?\n/).filter((l) => /^\|\s*\d+\s*\|/.test(l)).map(cellsOf).map((c) => {
    const needs = /\(needs?\b([^)]*)\)/i.exec(c[3] ?? "")?.[1];
    return { id: c[1] ?? "", title: c[2] ?? "", outcome: c[3] ?? "", status: (c[4] ?? "").replace(/`/g, ""), needs: needs?.match(/(?<!\d)\d{7}(?!\d)/g) ?? [], vague: needs !== undefined && !/(?<!\d)\d{7}(?!\d)/.test(needs) };
  });
}

/** The needs of a row that have not shipped yet. */
export const openNeeds = (row, rows) => row.needs.filter((id) => !rows.some((r) => r.id.startsWith(id + "-") && r.status === "shipped"));

/** The first planned row whose needs have all shipped, or null. */
export const freeRow = (rows) => rows.find((r) => r.status === "planned" && !openNeeds(r, rows).length) ?? null;

/** The decisions: { id, question, row, branch, kind, answer }. An empty answer still waits. */
export function decisionsOf(text) {
  return text.split(/^(?=## )/m).flatMap((part) => {
    const head = /^## (D-\d{3,}): (.*)/.exec(part);
    if (!head) return [];
    const field = (name) => (new RegExp("^- \\*\\*" + name + ":\\*\\* *(.*)$", "m").exec(part)?.[1] ?? "").replace(/`/g, "").trim();
    const answer = /^- \*\*Answer:\*\*([\s\S]*)/m.exec(part)?.[1].trim() ?? "";
    return [{ id: head[1], question: head[2].trim(), row: field("Row"), branch: field("Branch"), kind: field("Kind"), answer }];
  });
}

/** The questions of one row. */
export const questionsOf = (row, decisions) => decisions.filter((d) => d.row === row.id);

/** The first waiting row that has a question, with an answer to each one, or null. */
export const answeredRow = (rows, decisions) =>
  rows.find((r) => r.status === "waiting" && questionsOf(r, decisions).length > 0 && questionsOf(r, decisions).every((d) => d.answer)) ?? null;
