export const LEAD_SUBMISSIONS_PER_HOUR = 5;
export function exceedsLeadSubmissionLimit(count: number) { return count > LEAD_SUBMISSIONS_PER_HOUR; }
