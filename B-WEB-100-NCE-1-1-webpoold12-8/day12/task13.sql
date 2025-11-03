DELETE FROM subscriptions WHERE id IN
(SELECT id FROM subscriptions ORDER BY DESC LIMIT 4);