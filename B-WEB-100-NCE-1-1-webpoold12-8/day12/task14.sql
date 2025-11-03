UPDATE subscriptions
SET name = 'Premium++'
WHERE id = (SELECT id FROM subscriptions ORDER BY id DESC LIMIT 1);