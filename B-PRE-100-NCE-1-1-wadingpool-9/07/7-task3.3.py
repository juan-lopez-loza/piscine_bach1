s = input("Entrer un password:")
n1 = 16
n2 = 3
n3 = 1

def funA(s, n1):
    x = 0
    for i in s:
        x = x + s.count(i)
    if x >= int(n1):
        return True
    else:
        return False

funA(s, n1)

def funB(s, n2):
    special_chars = """!\"#$%&'()*+,-./:;<=>?@[\]^_`{|}~"""
    x = 0
    for i in special_chars:
        x = x + s.count(i)
    if x >= int(n2):
        return True
    else:
        return False

funB(s, n2)

def funC(s, n3):
    num = "0123456789"
    x = 0
    for i in num:
        x = x + s.count(i)
    if x >= int(n3):
        return True
    else:
        return False

funC(s, n3)

def passcheck(function, n, password):
    try:
        if function(password, n):
            print("Bon password.")
        else: 
            print("Mauvais password.")
    
    except ValueError as e:
        print(e)

passcheck(funA, "tgytf", s)
passcheck(funB, 3, s)
passcheck(funC, 1, s)