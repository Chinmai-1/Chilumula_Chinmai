SELECT s.speaker_name,
       COUNT(s.session_id) AS total_sessions
FROM Sessions s
GROUP BY s.speaker_name
HAVING COUNT(s.session_id) > 1
ORDER BY total_sessions DESC;