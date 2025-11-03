def my_sum(*args):
    
    try:
        for element in args:
            if element == float():
                print(sum(args))
    except ValueError:
        print("Erreur : tous les éléments doivent être des nombres.")
