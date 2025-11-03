with open("zen.txt", "r") as zen:
    contenue = zen.read()

def longest(contenue):
    mots = contenue.split()
    longest_word = ""
    for mot in mots:
        if len(mot) > len(longest_word):
            longest_word = mot
    print(longest_word)

longest(contenue)