UPDATE movies
SET producer_id = (SELECT producer_id
                   FROM movies
                   JOIN producers ON movies.producer_id = producers.id
                   WHERE producers.name LIKE '%film'
                   GROUP BY producer_id
                   ORDER BY COUNT(movies.producer_id) ASC, producer_id ASC LIMIT 1
                   )
WHERE producer_id IS NULL