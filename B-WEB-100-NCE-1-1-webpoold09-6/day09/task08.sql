SELECT COUNT(id) as "Number of movies ending with ""tion"""
FROM movies
WHERE movies.title LIKE "%tion";