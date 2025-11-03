UPDATE profiles
SET email = REPLACE(email, "@machin.com", "@epitech.eu")
WHERE email IS NOT NULL;