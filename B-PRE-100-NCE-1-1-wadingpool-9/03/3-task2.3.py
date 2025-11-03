#premiere ligne on défini une variable string qui contient 
# une chaine de caractères, deuxieme ligne on défini une 
# variable position qui contient la variable string.find("a") 
# qui sert a trouvé les a contenu dans la chaine de caratères du string 
# puis on affiche position, donc le résultat du find 

string = " Hello world !"
position = string . find ("a")
print ( position )

#rectification find retourne la position du premier a trouvé
#si le caractere n'est pas trouvé il retourne -1