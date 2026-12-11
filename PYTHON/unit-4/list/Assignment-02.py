# Section A -- Output Guessing (25 Questions)

# Topic 1: Membership Operator (in)

# Q1. Membership in a String

text = "python"

print("p" in text)
print("P" in text)
print("tho" in text)
print("java" in text)

# True
# False
# True
# False

# Q2. Membership in a List

numbers = [10, 20, 30, 40, 50]

print(10 in numbers)
print(25 in numbers)
print(50 in numbers)
print(10 not in numbers)

# True
# False
# True
# False

# Topic 2: Concatenation (+)

# Q3. String Concatenation

a = "Good"
b = "Morning"

print(a + b)
print(a + " " + b)
# GoodMorning
# Good Morning

# Q4. List Concatenation

first = [1, 2]
second = [3, 4]

result = first + second

print(result)
print(first)
print(second)
# [1, 2, 3, 4]
# [1, 2]
# [3, 4]

# Topic 3: append() Method

# Q5. Append Elements One by One

numbers = []

numbers.append(10)
numbers.append(20)
numbers.append(30)

print(numbers)
print(len(numbers))

# [10, 20, 30]
# 3

# Q6. Append Different Data Types

details = []

details.append("Aarav")
details.append(18)
details.append(True)
details.append(75.5)

print(details)
print(type(details[1]))
print(type(details[2]))

# ['Aarav', 18, True, 75.5]
# <class 'int'>
# <class 'bool'>

# Topic 4: Assignment and Reference Behaviour

# Q7. Assigning One Integer Variable to Another
a = 10
b = a

b += 1

print(a)
print(b)
10
11

# Q8. Two Variables Referencing the Same List

first = [1, 2, 3]
second = first

second += [4]

print(first)
print(second)
print(first is second)
# [1, 2, 3, 4]
# [1, 2, 3, 4]
# True

# Q9. Changing a Shared List Using append()

first = [5, 10, 15]
second = first

second.append(20)

print(first)
print(second)
print(id(first) == id(second))

# [5, 10, 15, 20]
# [5, 10, 15, 20]
# True

# Q10. Creating a Shallow Copy Using copy()

first = [1, 2, 3]
second = first.copy()

second.append(4)

print(first)
print(second)
print(first is second)
print(first == second)
# [1, 2, 3]
# [1, 2, 3, 4]
# False
# False

# Q11. Copying a List and Comparing Object IDs

first = ["red", "green", "blue"]
second = first.copy()

print(first == second)
print(first is second)
print(id(first) == id(second))
# True
# False
# False

# Topic 5: insert() Method

# Q12. Insert at Different Positions

numbers = [10, 30, 40]

numbers.insert(1, 20)
numbers.insert(0, 5)

print(numbers)

# [5, 10, 20, 30, 40]

# Q13. Insert Using an Index Beyond the List Length

numbers = [0, 1]

numbers.insert(5, 2)

print(numbers)
print(numbers[2])
# [0, 1, 2]
# 2

# Topic 6: extend() Method

first = [1, 2]
second = [3, 4]

first.extend(second)

print(first)
print(second)
# [1, 2, 3, 4]
# [3, 4]

# Q15. Extend with a Nested List

numbers = []

numbers.extend([1, 2])
numbers.extend([[3, 4]])

print(numbers)
print(len(numbers))
print(numbers[2])
# [1, 2, [3, 4]]
# 3
# [3, 4]

# Topic 7: pop() and remove() Methods

# Q16. pop() Without an Index

numbers = [10, 20, 30, 40]

removed = numbers.pop()

print(numbers)
print(removed)

# [10, 20, 30]
# 40

# Q17. pop() with an Index

numbers = [10, 20, 30, 40, 50]

removed = numbers.pop(1)

print(numbers)
print(removed)

# [10, 30, 40, 50]
# 20

# Q18. remove() Deletes the First Matching Value

numbers = [1, 2, 2, 3, 2, 4]

numbers.remove(2)

print(numbers)
print(numbers.count(2))
# [1, 2, 3, 2, 4]
# 2

Topic 8: del and clear()

# Q19. Delete an Element Using del

numbers = [10, 20, 30, 40, 50]

del numbers[1]

print(numbers)

# [10, 30, 40, 50]

# Q20. Delete a Slice Using del

numbers = [10, 20, 30, 40, 50, 60]

del numbers[1:4]

print(numbers)

# [10, 50, 60]

# Q21. Clear All Elements

numbers = [1, 2, 3, 4]

numbers.clear()

print(numbers)
print(len(numbers))

# []
# 0

# Topic 9: index() and count() Methods

# Q22. Find an Element's Index

numbers = [10, 20, 30, 20, 40]

print(numbers.index(20))
print(numbers.index(40))
# 1
# 4

# Q23. Count Repeated Elements

numbers = [1, 2, 3, 3, 3, 4, 4, 5]

print(numbers.count(3))
print(numbers.count(4))
print(numbers.count(7))
# 3
# 2
# 0

Topic 10: sort() and reverse() Methods

# Q24. Sort Numbers and Strings

numbers = [20, 10, 5, 10, 13, 34]

numbers.sort()

print(numbers)

words = ["ball", "apple", "cat"]
words.sort()

print(words)
# [5, 10, 10, 13, 20, 34]
# ['apple', 'ball', 'cat']

# Q25. Difference Between sort() and reverse()

first = [5, 2, 8, 1]

first.sort()
print(first)

first.reverse()
print(first)

second = [5, 2, 8, 1]
second.reverse()
print(second)

# [1, 2, 5, 8]
# [8, 5, 2, 1]
# [1, 8, 2, 5]


# Section B -- Statement-Based Programming (25 Questions)

# Topic 1: Membership Operator (in)

# Q26. Search for a Character in a String
word = input("Enter a word : ")
character= input("Enter a character : ")
if character in word:
    print(f"{character} is present in {word}.")
else :
    print(f"{character} is not present in {word}.")

# Q27. Check Whether a Number Exists in a List

numbers = [12, 25, 38, 45, 50, 63]
num= int(input("Enter a number : "))
if num in numbers:
    print( f"{num}  is present in the list.")
else:
    print( f"{num}  is not present in the list.")

# Topic 2: Concatenation (+)

# Q28. Join Two Strings

first_name = input("Enter first name : ")
last_name = input("Enter last name : ")
print("Full name: "+first_name + " " + last_name)

# Q29. Combine Two Lists
first = [10, 20, 30]
second = [40, 50, 60]

print("First list :", first)
print("Second list :", second)
print("Combined list :", first+second)


Topic 3: append() Method and User Input

# Q30. Create a List of Numbers

my_list=[]
n = int(input("How many numbers? "))
for i in range(1, n + 1):
    num = int(input(f"Enter number {i} : "))
    my_list.append(num)
print("Final list :",my_list)
print("Total elements :",len(my_list))


# Q31. Create a List of Student Names

my_list=[]
num = int(input("How many students ? "))
for i in range (1,num+1):
    name = input(f"Enter student {i} name : ")
    my_list.append(name)
print(my_list)

# Q32. Create a List of Even Numbers

n = int(input("How many numbers? "))
numbers = []
even_numbers = []

for i in range(1, n + 1):
    num = int(input(f"Enter number {i} : "))
    numbers.append(num)
    if num % 2 == 0:
        even_numbers.append(num)

print("Original list:", numbers)
print("Even numbers:", even_numbers)

# Topic 4: Reference Behaviour and Shallow Copy

# Q33. Observe Changes Through Two References

first = [10, 20, 30]
second = first
second.append(40)
is_same = first == second
print("First list:",first)
print("Second list:",second)
print("Same object:",is_same)

# First list: [10, 20, 30, 40]
# Second list: [10, 20, 30, 40]
# Same object: True

# Q34. Create an Independent Copy

original = [2, 4, 6, 8]
original_copy =original.copy()
original_copy.append(10)

print("Original list:",original)
print("Copied list:",original_copy)
print("Same object:",original==original_copy)
# Original list: [2, 4, 6, 8]
# Copied list: [2, 4, 6, 8, 10]
# Same object: False

# Q35. Observe Shallow Copy with a Nested List

original = [[1, 2], [3, 4]]
copied = original.copy()
copied[0].append(5)
copied[1] = [7, 8]
print("Original:", original)
print("Copied:", copied)
# Original: [[1, 2, 5], [3, 4]]
# Copied: [[1, 2, 5], [7, 8]]

# Topic 5: insert() Method

# Q36. Insert an Element at a Given Position

numbers = [10, 20, 40, 50]
value = int(input("Enter a number: "))
index = int(input("Enter an index: "))
numbers.insert(index, value)
print("Updated list:", numbers)
# Enter a number: 30
# Enter an index: 2
# Updated list: [10, 20, 30, 40, 50]

# Q37. Insert an Element at the Beginning

names = ["Riya", "Aman", "Karan"]
new_name = input("Enter a name: ")
names.insert(0, new_name)
print("Updated names:", names)
# Enter a name: 123
# Updated names: ['123', 'Riya', 'Aman', 'Karan']

# Topic 6: extend() Method

# Q38. Extend One List with Another

morning_batch = ["Aarav", "Riya", "Kabir"]
evening_batch = ["Meera", "Dev"]

morning_batch.extend(evening_batch)

print("Morning batch:", morning_batch)
print("Evening batch:", evening_batch)

# Morning batch: ['Aarav', 'Riya', 'Kabir', 'Meera', 'Dev']
# Evening batch: ['Meera', 'Dev']

# Q39. Extend a List with Multiple Values

list = []
numbers = []

numbers.extend([10, 20])
numbers.extend([30, 40, 50])

print("Final list:", numbers)
print("Length:", len(numbers))

# Topic 7: pop() and remove() Methods

# Q40. Remove the Last Element Using pop()

numbers = [10, 20, 30, 40, 50]
Removed_value= numbers.pop()
print("Updated list :",numbers)
print("Removed value :",Removed_value)
# Updated list : [10, 20, 30, 40]
# Removed value : 50

# Q41. Remove an Element at a Given Index

numbers = [5, 10, 15, 20, 25, 30]
index= int(input("Enter index to remove: "))
Removed_value= numbers.pop(index)
print("Removed value :",Removed_value)
print("Updated list :",numbers)
# Removed value : 15
# Updated list : [5, 10, 20, 25, 30]

# Q42. Remove a Particular Value

numbers = [10, 20, 30, 20, 40, 20]
value = int(input("Enter value to remove: "))
numbers.remove(value)

print("Updated list:", numbers)
# Enter value to remove: 20
# Updated list: [10, 30, 20, 40, 20]

# Topic 8: del and clear()

# Q43. Delete an Element and a Slice

numbers = [10, 20, 30, 40, 50, 60, 70]
numbers = [10, 20, 30, 40, 50, 60, 70]

del numbers[1]
del numbers[2:4]

print("Final list:", numbers)
# Final list: [10, 30, 60, 70]

# Q44. Clear a List

subjects = ["Python", "Maths", "English", "Physics"]
subjects.clear()
print("Subjects:", subjects)
print("Length:", len(subjects))

# Topic 9: index() and count() Methods

# Q45. Find the First Position of a Value

numbers = [12, 25, 18, 25, 30, 25]

target = int(input("Enter number to search: "))
pos = numbers.index(target)

print("First occurrence index:", pos)
