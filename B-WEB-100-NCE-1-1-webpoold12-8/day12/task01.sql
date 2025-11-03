SELECT COUNT(id) AS "Number of members", ROUND(AVG(STRFTIME(datetime('now')) - STRFTIME(birthdate))) AS "Average age"
FROM profiles