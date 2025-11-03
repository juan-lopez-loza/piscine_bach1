a = 1 
chaine = ""
first_num = True

while a <= 11111111111:
    if not first_num:
        chaine += " + "
    else:
        first_num = False

    chaine += str(a)

    a = a * 10 + 1

print(chaine)