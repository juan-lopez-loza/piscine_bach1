def pgcd(a, b):
    while b != 0:
        reste = a % b
        a = b
        b = reste
    return a

def ppcm(a, b):
    return (a * b) // pgcd(a, b)

result = 1 
for i in range(1, 21):
    result = ppcm (result, i)
print(result)

#result = 1
#for i in range(1, 201):
 #   result = ppcm(result, i)
#print(result)

#result = 1
#for i in range(1, 2001):
 #   result = ppcm(result, i)
#print(result)