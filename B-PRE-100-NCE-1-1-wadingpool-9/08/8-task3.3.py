x = ["apple", "banana", "kiwi", "pear"]


def func(x):
    if len(x) <= 4:
        return True
    else:
        return False
    
characters = filter(func, x)

for x in characters:
    print(x)