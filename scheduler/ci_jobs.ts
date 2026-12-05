// Stub for agent-runtime#4564's live check of `land`: one local job.
export const ciJobs = () => [{ workflow: 'test', job: 'stub', run: 'test -f land-live.txt && echo stub suite ran', note: null }];
export const readWorkflows = () => [];
