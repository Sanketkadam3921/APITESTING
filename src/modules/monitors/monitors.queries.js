export const MonitorQueries = {
    createMonitor: `
    INSERT INTO monitors (test_id, interval_sec, threshold_ms, status)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `,
    getMonitorsByUser: `
    SELECT m.* 
    FROM monitors m
    JOIN tests t ON m.test_id = t.id
    WHERE t.user_id = $1
    ORDER BY m.created_at DESC
  `,
    getMonitorById: `
    SELECT m.* 
    FROM monitors m
    JOIN tests t ON m.test_id = t.id
    WHERE m.id = $1 AND t.user_id = $2
  `,
    deleteMonitor: `
    DELETE FROM monitors 
    WHERE id = $1
    RETURNING *
  `,
    updateMonitorStatus: `
    UPDATE monitors
    SET status = $1, updated_at = NOW()
    WHERE id = $2
    RETURNING *
  `,
};
