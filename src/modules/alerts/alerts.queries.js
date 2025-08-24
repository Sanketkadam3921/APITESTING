export const AlertsQueries = {
    createAlert: `
    INSERT INTO alerts (monitor_id, type, message)
    VALUES ($1, $2, $3)
    RETURNING *
  `,
    getAlertsByUser: `
    SELECT a.*
    FROM alerts a
    JOIN monitors m ON a.monitor_id = m.id
    JOIN tests t ON m.test_id = t.id
    WHERE t.user_id = $1
    ORDER BY a.triggered_at DESC
  `,
    configureThreshold: `
    UPDATE monitors
    SET threshold_ms = $1, updated_at = NOW()
    WHERE id = $2
    RETURNING *
  `
};
