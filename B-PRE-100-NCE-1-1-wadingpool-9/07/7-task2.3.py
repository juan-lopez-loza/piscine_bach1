import os 
from os import path 

chemin = "/users/juan/B-PRE-100-NCE-1-1-wadingpool-9"

def recursive(chemin):
    dir = os.listdir(chemin)
    print(dir)
    for i in dir:
        if path.isdir(chemin + "/" + i ):
            recursive(chemin + "/" + i)

recursive(chemin)

