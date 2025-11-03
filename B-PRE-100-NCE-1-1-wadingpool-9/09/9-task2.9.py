with open("zen.txt", "r") as zen:
    content = zen.read()

def frequency(content):
    words = content.split()
    freq = {}
    for word in words:
        if word in freq:
           freq[word]= freq[word] + 1 
        else:
            freq[word] = 1
    print(freq)

frequency(content)