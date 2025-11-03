SELECT room_number as "Room numbers", name as "Room names"
FROM rooms
WHERE seats > 0 AND floor != 1;