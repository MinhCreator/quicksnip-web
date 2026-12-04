const poll = async (fn, condition, interval = 1000, timeout = 30000) => {
  const start = Date.now();
  while (true) {
    const result = await fn();
    if (condition(result)) return result;
    if (Date.now() - start > timeout) throw new Error("Poll timed out");
    await sleep(interval);
  }
};

const jobStatus = await poll(
  () => fetch(`/api/jobs/${id}`).then((r) => r.json()),
  (data) => data.status === "completed",
  2000,
  60000,
);
