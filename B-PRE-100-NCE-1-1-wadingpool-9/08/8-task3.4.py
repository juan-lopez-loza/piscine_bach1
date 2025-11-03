temp = [-10, 0, 17.6, 28, 100]

def func(temp):
    x = 0
    x = temp * 9/5 + 32
    return x 

f = map(func, temp)

print(list(f))