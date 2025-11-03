SELECT CONCAT(UPPER(SUBSTRING(lastname, 1, 1)), SUBSTRING(lastname, 2), '-', UPPER(SUBSTRING(firstname, 1, 1)), SUBSTRING(firstname, 2))  AS "Full name"
FROM profiles
ORDER BY birthdate ASC;