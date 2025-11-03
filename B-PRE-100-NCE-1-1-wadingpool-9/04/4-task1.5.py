print("Enter an integer:")
user_integer = input()

result = ""

if int(user_integer) == 42:
    result += "a"
if int(user_integer) <= 21:
    result += "b"
if (int(user_integer) % 2) == 0:
    result += "c"
if (int(user_integer) / 2) < 21:
    result += "d"
if (int(user_integer) % 2) != 0:
    result += "e"
if int(user_integer) >= 45:
    result += "e"
if result == "":
    result += "f"

print(result)