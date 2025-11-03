SELECT title
FROM movies
JOIN genres ON movies.genre_id = genres.id
WHERE genres.name IN ("action", "romance");