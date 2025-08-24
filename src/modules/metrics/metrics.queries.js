export const MetricsQueries = {
    createMetric: `
    INSERT INTO metrics (monitor_id, status_code, response_time_ms)
    VALUES ($1, $2, $3)
    RETURNING *
  `,
    getMetricsByMonitor: `
    SELECT * FROM metrics 
    WHERE monitor_id = $1
    ORDER BY timestamp DESC
    LIMIT 100
  `,
    getUptimeStats: `
    SELECT 
      COUNT(*) FILTER (WHERE status_code BETWEEN 200 AND 299) * 100.0 / NULLIF(COUNT(*), 0) as uptime_percentage,
      AVG(response_time_ms) as avg_response_time
    FROM metrics
    WHERE monitor_id = $1
  `
};
