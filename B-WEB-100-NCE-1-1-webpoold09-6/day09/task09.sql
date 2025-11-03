SELECT COUNT(title) as "Number of 'western' movies"
FROM movies
JOIN genres ON movies.genre_id = genres.id
JOIN producers ON movies.producer_id = producers.id
WHERE genres.name IN ("western") And producers.name IN ("tartan movies", "lionsgate uk");