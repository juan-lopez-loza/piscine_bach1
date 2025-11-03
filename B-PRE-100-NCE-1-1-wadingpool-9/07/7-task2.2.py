def palindrome_recursif():
    texte = input("Entrer une phrase :")
    texte = texte.replace(" ", "")
    if texte == texte[::-1]:
        return True
    else:
        return False
    
print(palindrome_recursif())