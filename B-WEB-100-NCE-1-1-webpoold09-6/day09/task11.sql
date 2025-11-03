PRAGMA case_sensitive_like = ON;
SELECT COUNT(title) as "Number of movies that starts with ""eX"""
FROM movies
WHERE movies.title LIKE "eX%";