first_names = [" Jackie ", " Chuck ", " Arnold ", " Sylvester "]
last_names = [" Stallone ", " Schwarzenegger ", " Norris ", " Chan "]

magic = [* zip ( first_names , last_names [:: -1]) ]

print ( magic [0])
print ( magic [1][0])
print ( magic [1][1])

#la fonction magic permet de selectioner un prénom et un nom en prenant la liste à l'envers
#ensuite on print la fonction magic en lui indiquand ou elle doit s'effectuer 
#le premier print on indique la position 0 donc on prend le premier prénom et le dernier nom car la liste nom est inversée
#le 2ème print on indique la position 1 donc on prend le 2ème prénom de la liste et aucun nom car celui indiqué à déjà été appelé 
#le 3ème print on indique la position 1 mais il ne se print pas car déjà appelé et on print le 2ème nom en prenant la liste à l'envers
# Le code crée des paires (prénom, nom) en associant la 
# liste des prénoms avec la liste des noms inversée.
# Puis il affiche :
# la première paire complète,
# le deuxième prénom,
# puis le deuxième nom (dans la liste inversée).