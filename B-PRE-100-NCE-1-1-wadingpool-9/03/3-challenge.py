w1 = "cat"
w2 = "garden"
w3 = "mice"

sentence1 = "the CataCat attaCk a Cat"
sentence2 = "thE Cat's tactic wAS tO surpRISE thE mIce iN tHE gArdeN"

x1 = ((sentence1.lower()).count(w1))
x2 = ((sentence1.lower()).count(w2))
x3 = ((sentence1.lower()).count(w3))
x4 = ((sentence2.lower()).count(w1))
x5 = ((sentence2.lower()).count(w2))
x6 = ((sentence2.lower()).count(w3))
y1 = ((sentence1.lower()).count(w1[::-1]))
y2 = ((sentence1.lower()).count(w2[::-1]))
y3 = ((sentence1.lower()).count(w3[::-1]))
y4 = ((sentence2.lower()).count(w1[::-1]))
y5 = ((sentence2.lower()).count(w2[::-1]))
y6 = ((sentence2.lower()).count(w3[::-1]))

print(x1+x2+x3+y1+y2+y3)
print(x4+x5+x6+y4+y5+y6)

#Exactement 👍 avec une boucle for !

#L’idée serait de :

#Stocker tes mots clés dans une liste (["cat", "garden", "mice"])

#Boucler dessus pour compter chaque mot ET son inverse dans la phrase

#Ajouter les résultats dans un compteur total

#👉 Comme ça, tu n’aurais plus besoin de x1, x2, … y6.

#Tu veux que je t’aiguille avec un squelette de boucle pour remplacer tout ton bloc de variables ?