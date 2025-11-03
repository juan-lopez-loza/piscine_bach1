superheroes = {
    "Batman" : {
        "id": 1 ,
        "aliases": [" Bruce Wayne ", " Dark knight "] ,
        "location": {
            " number " : 1007 ,
            " street ": " Mountain Drive ",
            "city": " Gotham "
            }
} ,
"Superman" : {
    "id": 2 ,
    "aliases": ["Kal -El", " Clark Kent ", "The Man of Steel "],
    "location": {
        " number " : 344 ,
        " street ": " Clinton Street ",
        " apartment ": "3D",
        "city": " Metropolis "
        }
    } ,
}

superheroes["Batman"]["aliases"].append("Caped Crusader")
superheroes["Wolverine"] = {"id": 3,  "aliases": [], "location": {}}

for hero in superheroes:
    print(hero + ":")
    if not superheroes[hero]["aliases"]:
        print("No aliases found.")
    else:
        for alias in superheroes[hero]["aliases"]:
            print(alias.strip())