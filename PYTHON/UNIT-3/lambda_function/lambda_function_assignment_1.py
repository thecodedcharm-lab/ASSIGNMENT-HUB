# Python Practice: Lambda Functions, map(), filter(), sorted() and join()

# ======================================================
# Section A: Lambda Functions
# ======================================================


# ------------------------------------------------------
# Q1. Greeting Message
# ------------------------------------------------------

greet = lambda: "Welcome to Python"

print(greet())

# Output:
# Welcome to Python


# ------------------------------------------------------
# Q2. Square of a Number
# ------------------------------------------------------

square = lambda n: n * n

print(square(5))
print(square(8))
print(square(0))

# Output:
# 25
# 64
# 0


# ------------------------------------------------------
# Q3. Find the Smaller Number
# ------------------------------------------------------

smallest = lambda a, b: a if a < b else b

print(smallest(4, 7))
print(smallest(3, 9))
print(smallest(7, 7))

# Output:
# 4
# 3
# 7


# ======================================================
# Section B: Sorting with sorted()
# ======================================================


# ------------------------------------------------------
# Q4. Sort Numbers in Ascending Order
# ------------------------------------------------------

numbers = [8, 3, 6, 1, 9, 2]

result = sorted(numbers)

print(result)

# Output:
# [1, 2, 3, 6, 8, 9]


# ------------------------------------------------------
# Q5. Sort Characters of a String
# ------------------------------------------------------

word = "banana"

result = sorted(word)

print(result)

# Output:
# ['a', 'a', 'a', 'b', 'n', 'n']


# ------------------------------------------------------
# Q6. Sort Numbers by Their Last Digit
# ------------------------------------------------------

numbers = [42, 15, 31, 28, 53, 14]

result = sorted(numbers, key=lambda n: n % 10)

print(result)

# Output:
# [31, 42, 53, 14, 15, 28]


# ------------------------------------------------------
# Q7. Sort Words by Their Length
# ------------------------------------------------------

words = ["elephant", "cat", "tiger", "ox", "lion"]

result = sorted(words, key=lambda word: len(word))

print(result)

# Output:
# ['ox', 'cat', 'lion', 'tiger', 'elephant']


# ======================================================
# Section C: map() and join()
# ======================================================


# ------------------------------------------------------
# Q8. Convert a String into Uppercase
# ------------------------------------------------------

word = "hello"

result = "".join(map(lambda ch: ch.upper(), word))

print(result)

# Output:
# HELLO


# ------------------------------------------------------
# Q9. Add 10 to Every Number
# ------------------------------------------------------

numbers = [5, 12, 20, 7]

result = list(map(lambda n: n + 10, numbers))

print(result)

# Output:
# [15, 22, 30, 17]


# ------------------------------------------------------
# Q10. Convert Numbers into Strings and Join Them
# ------------------------------------------------------

numbers = [10, 20, 30, 40]

result = "-".join(map(str, numbers))

print(result)

# Output:
# 10-20-30-40


# ------------------------------------------------------
# Q11. Join Characters with a Separator
# ------------------------------------------------------

word = "CODE"

result = "_".join(word)

print(result)

# Output:
# C_O_D_E


# ------------------------------------------------------
# Q12. Convert Every Word into Uppercase
# ------------------------------------------------------

words = ["apple", "banana", "mango"]

result = list(map(lambda word: word.upper(), words))

print(result)

# Output:
# ['APPLE', 'BANANA', 'MANGO']


# ------------------------------------------------------
# Q13. Find the Length of Every Word
# ------------------------------------------------------

words = ["cat", "elephant", "dog", "tiger"]

result = list(map(lambda word: len(word), words))

print(result)

# Output:
# [3, 8, 3, 5]


# ======================================================
# Section D: filter() with lambda
# ======================================================


# ------------------------------------------------------
# Q14. Filter Vowels from a String
# ------------------------------------------------------

word = "education"

result = "".join(filter(lambda ch: ch in "aeiou", word))

print(result)

# Output:
# euaio


# ------------------------------------------------------
# Q15. Filter Even Numbers
# ------------------------------------------------------

numbers = [11, 20, 15, 8, 7, 14, 9, 6]

result = list(filter(lambda n: n % 2 == 0, numbers))

print(result)

# Output:
# [20, 8, 14, 6]


# ------------------------------------------------------
# Q16. Filter Words Starting with a Vowel
# ------------------------------------------------------

words = ["apple", "banana", "orange", "grapes", "umbrella", "kiwi"]

result = list(filter(lambda word: word[0] in "aeiou", words))

print(result)

# Output:
# ['apple', 'orange', 'umbrella']


# ------------------------------------------------------
# Q17. Filter Numbers Greater Than 50
# ------------------------------------------------------

numbers = [12, 75, 50, 91, 34, 60, 49]

result = list(filter(lambda n: n > 50, numbers))

print(result)

# Output:
# [75, 91, 60]


# ------------------------------------------------------
# Q18. Filter Words with More Than Four Characters
# ------------------------------------------------------

words = ["pen", "apple", "book", "orange", "sun", "grapes"]

result = list(filter(lambda word: len(word) > 4, words))

print(result)

# Output:
# ['apple', 'orange', 'grapes']


# ======================================================
# Section E: Combining filter(), map() and join()
# ======================================================


# ------------------------------------------------------
# Q19. Filter and Join Numbers
# ------------------------------------------------------

numbers = [5, 12, 8, 25, 10, 31, 7, 16]

filtered = filter(lambda n: n > 10, numbers)

converted = map(str, filtered)

result = ",".join(converted)

print(result)

# Output:
# 12,25,31,16


# ------------------------------------------------------
# Q20. Convert Only Even Numbers into Strings
# ------------------------------------------------------

numbers = [3, 8, 11, 14, 5, 20, 7, 22]

filtered = filter(lambda n: n % 2 == 0, numbers)

converted = map(str, filtered)

result = "-".join(converted)

print(result)

# Output:
# 8-14-20-22
