s = input("Entrer une phrase ou des nombres :")
n = input("Entrer un nombre :")


def funA(s, n):
    x = len(s)
    if x == int(n):
        print("Il y a autant de caractères que le nombre entrer.")
    else:
        print("Il n'y a pas autant de caractères que le nombre entrer.")

funA(s, n)

def funB(s, n):
    special_chars = """!\"#$%&'()*+,-./:;<=>?@[\]^_`{|}~"""
    x = 0
    for i in special_chars:
       x = x + s.count(i)
    if x == int(n): 
        print("Il y a autant de caractères spéciaux que le nombre entrer.")
    else:
        print("Il n'y a pas autant de caractères spéciaux que le nombre entrer.")
       
funB(s, n)

def funC(s, n):
    num = "0123456789"
    x = 0
    for i in num:
       x = x + s.count(i)
    if x == int(n): 
        print("Il y a autant de nombres que le nombre entrer.")
    else:
        print("Il n'y a pas autant de nombres que le nombre entrer.")

funC(s, n)