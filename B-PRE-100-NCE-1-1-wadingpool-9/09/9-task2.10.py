with open("zen.txt", "r") as zen:
    content = zen.read()

def frequency(content):
    freq = {}
    for leters in content:
        if leters in freq:
           freq[leters]= freq[leters] + 1 
        else:
            freq[leters] = 1
    print(freq)

frequency(content)