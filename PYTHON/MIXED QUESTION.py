# ======================================================
# Section A — Set Practice
# ======================================================

# --------------------------------------------------------
# Q1. Create a Set and Remove Duplicates

n = int(input("Enter number of elements: "))
numbers = input("Enter numbers: ").split()

numbers_set = set()

for number in numbers:
    numbers_set.add(int(number))

print(numbers_set)

# --------------------------------------------------------

# --------------------------------------------------------
# Q2. Count Unique Elements

n = int(input("Enter number of words: "))
words = input("Enter words: ").split()

unique_words = set(words)

print(len(unique_words))

# --------------------------------------------------------

# --------------------------------------------------------
# Q3. Check Whether an Element Exists

n = int(input("Enter number of elements: "))
numbers = input("Enter numbers: ").split()

numbers_set = set()

for number in numbers:
    numbers_set.add(int(number))

target = int(input("Enter target: "))

if target in numbers_set:
    print("Found")
else:
    print("Not Found")

# --------------------------------------------------------

# --------------------------------------------------------
# Q4. Find Common Subjects

n = int(input("Enter number of subjects in Group A: "))
group_a = set(input("Enter subjects: ").split())

m = int(input("Enter number of subjects in Group B: "))
group_b = set(input("Enter subjects: ").split())

common_subjects = group_a & group_b

print(common_subjects)

# --------------------------------------------------------

# --------------------------------------------------------
# Q5. Find Subjects Selected Only by Group A

n = int(input("Enter number of subjects in Group A: "))
group_a = set(input("Enter subjects: ").split())

m = int(input("Enter number of subjects in Group B: "))
group_b = set(input("Enter subjects: ").split())

only_group_a = group_a - group_b

print(only_group_a)

# --------------------------------------------------------

# --------------------------------------------------------
# Q6. Find All Unique Participants

n = int(input("Enter participants in Class A: "))
class_a = set(input("Enter names: ").split())

m = int(input("Enter participants in Class B: "))
class_b = set(input("Enter names: ").split())

all_participants = class_a | class_b

print(all_participants)

# --------------------------------------------------------

# --------------------------------------------------------
# Q7. Find Participants Who Joined Exactly One Event

n = int(input("Enter participants in Event A: "))
event_a = set(input("Enter names: ").split())

m = int(input("Enter participants in Event B: "))
event_b = set(input("Enter names: ").split())

exactly_one_event = event_a ^ event_b

print(exactly_one_event)

# --------------------------------------------------------

# --------------------------------------------------------
# Q8. Check Whether All Required Skills Are Available

n = int(input("Enter number of required skills: "))
required_skills = set(input("Enter required skills: ").split())

m = int(input("Enter number of candidate skills: "))
candidate_skills = set(input("Enter candidate skills: ").split())

if required_skills.issubset(candidate_skills):
    print("Eligible")
else:
    print("Not Eligible")

# --------------------------------------------------------

# --------------------------------------------------------
# Q9. Find the Number of Common and Unique Values

n = int(input("Enter number of elements in Set A: "))
set_a = set(map(int, input("Enter numbers: ").split()))

m = int(input("Enter number of elements in Set B: "))
set_b = set(map(int, input("Enter numbers: ").split()))

common_elements = set_a & set_b
unique_elements = set_a ^ set_b

print("Common elements:", len(common_elements))
print("Elements in exactly one set:", len(unique_elements))

# --------------------------------------------------------

# --------------------------------------------------------
# Q10. Find Unique Words in a Sentence

sentence = input("Enter a sentence: ")

words = sentence.lower().split()

unique_words = set(words)

print(len(unique_words))

# --------------------------------------------------------


# ========================================================
# Section B — Tuple Practice
# ========================================================

# --------------------------------------------------------
# Q11. Create a Tuple and Display Its Elements

n = int(input("Enter number of elements: "))
numbers = tuple(map(int, input("Enter numbers: ").split()))

print(numbers)

# --------------------------------------------------------

# --------------------------------------------------------
# Q12. Find the First and Last Elements

n = int(input("Enter number of elements: "))
numbers = tuple(map(int, input("Enter numbers: ").split()))

print("First element:", numbers[0])
print("Last element:", numbers[-1])

# --------------------------------------------------------

# --------------------------------------------------------
# Q13. Print a Tuple in Reverse Order

n = int(input("Enter number of elements: "))
numbers = tuple(map(int, input("Enter numbers: ").split()))

reversed_tuple = numbers[::-1]

print(reversed_tuple)

# --------------------------------------------------------

# --------------------------------------------------------
# Q14. Find the Sum and Average

n = int(input("Enter number of elements: "))
numbers = tuple(map(int, input("Enter numbers: ").split()))

total = sum(numbers)
average = total / len(numbers)

print("Sum:", total)
print(f"Average: {average:.2f}")

# --------------------------------------------------------

# --------------------------------------------------------
# Q15. Count Occurrences of an Element

n = int(input("Enter number of elements: "))
numbers = tuple(map(int, input("Enter numbers: ").split()))

target = int(input("Enter target: "))

count = numbers.count(target)

print(count)

# --------------------------------------------------------

# --------------------------------------------------------
# Q16. Find the Position of an Element

n = int(input("Enter number of elements: "))
numbers = tuple(map(int, input("Enter numbers: ").split()))

target = int(input("Enter target: "))

if target in numbers:
    print(numbers.index(target))
else:
    print("Not Found")

# --------------------------------------------------------

# --------------------------------------------------------
# Q17. Extract Elements Using Slicing

n = int(input("Enter number of elements: "))
numbers = tuple(map(int, input("Enter numbers: ").split()))

print("First three:", numbers[:3])
print("Last three:", numbers[-3:])
print("Without first and last:", numbers[1:-1])

# --------------------------------------------------------

# --------------------------------------------------------
# Q18. Unpack Student Details

name = input("Enter name: ")
age = int(input("Enter age: "))
city = input("Enter city: ")

student = (name, age, city)

name, age, city = student

print("Name:", name)
print("Age:", age)
print("City:", city)

# --------------------------------------------------------

# --------------------------------------------------------
# Q19. Swap Two Values Using Tuple Unpacking

a = int(input("Enter a: "))
b = int(input("Enter b: "))

a, b = b, a

print("After swapping:")
print("a =", a)
print("b =", b)

# --------------------------------------------------------

# --------------------------------------------------------
# Q20. Find the Largest and Smallest Values

n = int(input("Enter number of elements: "))
numbers = tuple(map(int, input("Enter numbers: ").split()))

print("Largest:", max(numbers))
print("Smallest:", min(numbers))

# --------------------------------------------------------


# ========================================================
# Section C — Mixed Practice: List, Tuple, and Set
# ========================================================

# --------------------------------------------------------
# Q21. Remove Duplicates but Keep the Original List Unchanged

n = int(input("Enter number of elements: "))
original_list = list(map(int, input("Enter numbers: ").split()))

unique_set = set(original_list)
unique_list = list(unique_set)

print("Original list:", original_list)
print("Unique values:", unique_list)

# --------------------------------------------------------

# --------------------------------------------------------
# Q22. Find Common Elements in Two Lists

n = int(input("Enter number of elements in List A: "))
list_a = list(map(int, input("Enter numbers: ").split()))

m = int(input("Enter number of elements in List B: "))
list_b = list(map(int, input("Enter numbers: ").split()))

set_a = set(list_a)
set_b = set(list_b)

common_elements = set_a & set_b

print(common_elements)

# --------------------------------------------------------

# --------------------------------------------------------
# Q23. Convert a List into a Tuple and Extract Values

n = int(input("Enter number of elements: "))
numbers = list(map(int, input("Enter numbers: ").split()))

numbers_tuple = tuple(numbers)

print("Tuple:", numbers_tuple)
print("First element:", numbers_tuple[0])
print("Last element:", numbers_tuple[-1])

# --------------------------------------------------------

# --------------------------------------------------------
# Q24. Store Unique Names in a List and a Tuple

n = int(input("Enter number of names: "))
names = input("Enter names: ").split()

unique_list = []
unique_set = set()

for name in names:
    if name not in unique_set:
        unique_list.append(name)
        unique_set.add(name)

unique_tuple = tuple(unique_list)

print("Unique list:", unique_list)
print("Unique tuple:", unique_tuple)

# --------------------------------------------------------

# --------------------------------------------------------
# Q25. Find Numbers Present in Only One List

n = int(input("Enter number of elements in List A: "))
list_a = list(map(int, input("Enter numbers: ").split()))

m = int(input("Enter number of elements in List B: "))
list_b = list(map(int, input("Enter numbers: ").split()))

set_a = set(list_a)
set_b = set(list_b)

result = set_a ^ set_b

print(result)

# --------------------------------------------------------

# --------------------------------------------------------
# Q26. Separate Even and Odd Numbers

n = int(input("Enter number of elements: "))
numbers = list(map(int, input("Enter numbers: ").split()))

even_list = []
odd_list = []

for number in numbers:
    if number % 2 == 0:
        even_list.append(number)
    else:
        odd_list.append(number)

even_tuple = tuple(even_list)
odd_tuple = tuple(odd_list)

print("Even tuple:", even_tuple)
print("Odd tuple:", odd_tuple)

# --------------------------------------------------------

# --------------------------------------------------------
# Q27. Find the Common Subjects of Three Students

n = int(input("Enter subjects of Student 1: "))
student_1 = set(input("Enter subjects: ").split())

m = int(input("Enter subjects of Student 2: "))
student_2 = set(input("Enter subjects: ").split())

p = int(input("Enter subjects of Student 3: "))
student_3 = set(input("Enter subjects: ").split())

common_subjects = student_1 & student_2 & student_3

print(common_subjects)

# --------------------------------------------------------

# --------------------------------------------------------
# Q28. Find the Second Largest Unique Number

n = int(input("Enter number of elements: "))
numbers = list(map(int, input("Enter numbers: ").split()))

unique_numbers = set(numbers)

if len(unique_numbers) < 2:
    print("Not Possible")
else:
    sorted_numbers = sorted(unique_numbers)
    print(sorted_numbers[-2])

# --------------------------------------------------------

# --------------------------------------------------------
# Q29. Compare Two Class Attendance Records

n = int(input("Enter number of roll numbers in Class 1: "))
class_1 = list(map(int, input("Enter roll numbers: ").split()))

m = int(input("Enter number of roll numbers in Class 2: "))
class_2 = list(map(int, input("Enter roll numbers: ").split()))

set_1 = set(class_1)
set_2 = set(class_2)

present_in_both = set_1 & set_2
only_in_first = set_1 - set_2
all_students = set_1 | set_2

print("Present in both:", present_in_both)
print("Only in first record:", only_in_first)
print("Total unique students:", len(all_students))

# --------------------------------------------------------

# --------------------------------------------------------
# Q30. Manage a Student's Subject Records

n = int(input("Enter number of subjects: "))
subjects = input("Enter subjects: ").split()

original_tuple = tuple(subjects)

unique_subjects = set(original_tuple)

new_subject = input("Enter additional subject: ")

unique_subjects.add(new_subject)

print("Original subjects:", original_tuple)
print("Updated unique subjects:", unique_subjects)
print("Total unique subjects:", len(unique_subjects))

# --------------------------------------------------------


# ========================================================
# Section D — Dictionary Practice
# ========================================================

# --------------------------------------------------------
# Q31. Access Dictionary Values

student = {
    'name': 'Raju',
    'age': 26,
    'city': 'Kalol'
}

print(student['name'])
print(student['city'])

# --------------------------------------------------------

# --------------------------------------------------------
# Q32. Access a Missing Key Safely

student = {
    'name': 'Raju',
    'age': 26,
    'city': 'Kalol'
}

grade = student.get('grade', 'Grade key not found!')

print(grade)

# --------------------------------------------------------

# --------------------------------------------------------
# Q33. Remove a Key Using pop()

student = {
    'name': 'Raju',
    'age': 26,
    'city': 'Kalol'
}

result = student.pop('grade', 'Grade key not found!')

print(result)

print(student)

# --------------------------------------------------------

# --------------------------------------------------------
# Q34. Remove the Last Inserted Item

student = {
    'name': 'Raju',
    'age': 26,
    'city': 'Kalol'
}

removed_item = student.popitem()

print(removed_item)
print(student)

# --------------------------------------------------------

# --------------------------------------------------------
# Q35. Empty a Dictionary

student = {
    'name': 'Raju',
    'age': 26,
    'city': 'Kalol'
}

student.clear()

print(student)

# --------------------------------------------------------

# --------------------------------------------------------
# Q36. Delete a Particular Key

student = {
    'name': 'Raju',
    'age': 26,
    'city': 'Kalol'
}

del student['name']

print(student)

# --------------------------------------------------------

# --------------------------------------------------------
# Q37. Display Dictionary Keys, Values, and Items

student = {
    'name': 'Raju',
    'age': 26,
    'city': 'Kalol'
}

print("Keys:", student.keys())
print("Values:", student.values())
print("Items:", student.items())

for key, value in student.items():
    print(key, value)

# --------------------------------------------------------

# --------------------------------------------------------
# Q38. Check Whether a Key Exists

student = {
    'name': 'Raju',
    'age': 26,
    'city': 'Kalol'
}

key = input("Enter key: ")

if key in student:
    print("Key Found")
else:
    print("Key Not Found")

# --------------------------------------------------------

# --------------------------------------------------------
# Q39. Understand Shallow Copy with a Nested Dictionary

student = {
    'name': 'Aman',
    'age': 19,
    'address': {
        'city': 'Delhi'
    }
}

copied_student = student.copy()

copied_student['age'] = 20
copied_student['address']['city'] = 'Mumbai'

print(student)
print(copied_student)

# --------------------------------------------------------

# --------------------------------------------------------
# Q40. Add a Default Value Using setdefault()

student = {
    'name': 'Sumit',
    'age': 19
}

result = student.setdefault('city', 'Kalol')

print(result)
print(student)

# --------------------------------------------------------

# --------------------------------------------------------
# Q41. Create a Dictionary Using fromkeys()

subjects = ('Python', 'Java', 'C++')

subject_status = dict.fromkeys(subjects, 'Not Started')

print(subject_status)

# --------------------------------------------------------

# --------------------------------------------------------
# Q42. Calculate Dictionary Statistics

marks = {
    'Aman': 85,
    'Riya': 92,
    'Karan': 78
}

values = marks.values()

print("Number of students:", len(marks))
print("Highest mark:", max(values))
print("Lowest mark:", min(values))
print("Total marks:", sum(values))

# --------------------------------------------------------

# --------------------------------------------------------
# Q43. Sort Dictionary Keys and Values

marks = {
    'Aman': 85,
    'Riya': 92,
    'Karan': 78
}

students = sorted(marks)
sorted_marks = sorted(marks.values())

print("Students:", students)
print("Marks:", sorted_marks)

# --------------------------------------------------------

# --------------------------------------------------------
# Q44. Find Products Above a Minimum Price

products = {
    'tea': 40,
    'coffee': 80,
    'juice': 60,
    'water': 20
}

minimum_price = int(input("Enter minimum price: "))

filtered_products = []

for product, price in products.items():
    if price >= minimum_price:
        filtered_products.append(product)

filtered_products = sorted(filtered_products)

for product in filtered_products:
    print(product)

# --------------------------------------------------------

# --------------------------------------------------------
# Q45. Find the Student with the Highest and Lowest Marks

marks = {
    'Aman': 85,
    'Riya': 92,
    'Karan': 78
}

highest_student = max(marks, key=marks.get)
lowest_student = min(marks, key=marks.get)

print("Highest scorer:", highest_student)
print("Lowest scorer:", lowest_student)

# --------------------------------------------------------


# ========================================================
# Section E — Dictionary Logic Practice
# ========================================================

# --------------------------------------------------------
# Q46. Reverse a Name-to-ID Dictionary

students = {
    'Asha': 101,
    'Ravi': 102,
    'Mina': 103
}

reversed_dictionary = {}

for name, student_id in students.items():
    reversed_dictionary[student_id] = name

print(reversed_dictionary)

# --------------------------------------------------------

# --------------------------------------------------------
# Q47. Combine Marks from Two Subjects

subject_1 = {
    'Aman': 40,
    'Riya': 45,
    'Karan': 35
}

subject_2 = {
    'Aman': 45,
    'Riya': 40,
    'Karan': 42
}

total_marks = {}

for student in subject_1:
    total_marks[student] = subject_1[student] + subject_2[student]

print(total_marks)

# --------------------------------------------------------

# --------------------------------------------------------
# Q48. Count the Frequency of Each Character

text = input("Enter a string: ")

frequency = {}

for character in text:
    if character != ' ':
        if character in frequency:
            frequency[character] = frequency[character] + 1
        else:
            frequency[character] = 1

print(frequency)

# --------------------------------------------------------

# --------------------------------------------------------
# Q49. List Employees by Department

departments = {
    'Sales': ['Asha', 'Ravi'],
    'Tech': ['Mina', 'Ravi']
}

employee_departments = {}

for department, employees in departments.items():
    for employee in employees:
        if employee not in employee_departments:
            employee_departments[employee] = []

        employee_departments[employee].append(department)

for employee in sorted(employee_departments):
    department_names = ", ".join(employee_departments[employee])
    print(f"{employee}: {department_names}")

# --------------------------------------------------------

# --------------------------------------------------------
# Q50. Find Common Subjects and Their Students

students = {
    'Asha': {'Python', 'Java'},
    'Ravi': {'Python', 'C++'},
    'Mina': {'Java', 'Python'}
}

subject_students = {}

for student, subjects in students.items():
    for subject in subjects:
        if subject not in subject_students:
            subject_students[subject] = []

        subject_students[subject].append(student)

for subject in sorted(subject_students):
    if len(subject_students[subject]) >= 2:
        student_names = sorted(subject_students[subject])
        print(f"{subject}: {', '.join(student_names)}")

# --------------------------------------------------------


# ========================================================
# Section F — Mixed Practice: List, Tuple, Set, and Dictionary
# ========================================================

# --------------------------------------------------------
# Q51. Create a Frequency Dictionary from a List

n = int(input("Enter number of elements: "))
numbers = list(map(int, input("Enter numbers: ").split()))

frequency = {}

for number in numbers:
    if number in frequency:
        frequency[number] = frequency[number] + 1
    else:
        frequency[number] = 1

print(frequency)

# --------------------------------------------------------

# --------------------------------------------------------
# Q52. Find Common Students in Two Subject Records

subject_1 = {
    'Python': ['Asha', 'Ravi', 'Mina']
}

subject_2 = {
    'Java': ['Ravi', 'Mina', 'Karan']
}

students_1 = set(subject_1['Python'])
students_2 = set(subject_2['Java'])

common_students = students_1 & students_2

sorted_students = sorted(common_students)

result = tuple(sorted_students)

print(result)

# --------------------------------------------------------

# --------------------------------------------------------
# Q53. Group Numbers by Their Remainder

n = int(input("Enter number of elements: "))
numbers = list(map(int, input("Enter numbers: ").split()))

groups = {
    0: [],
    1: [],
    2: []
}

for number in numbers:
    remainder = number % 3
    groups[remainder].append(number)

print(groups)

# --------------------------------------------------------

# --------------------------------------------------------
# Q54. Find Products Available in Both Stores

store_1 = {
    'tea': 10,
    'coffee': 5,
    'juice': 8
}

store_2 = {
    'coffee': 7,
    'juice': 4,
    'water': 12
}

products_1 = set(store_1.keys())
products_2 = set(store_2.keys())

common_products = products_1 & products_2

for product in sorted(common_products):
    total_quantity = store_1[product] + store_2[product]
    print(f"{product}: {total_quantity}")

# --------------------------------------------------------

# --------------------------------------------------------
# Q55. Create a Student Result Summary

students = {
    'Riya': (85, 90, 88),
    'Aman': (80, 75, 82),
    'Karan': (95, 90, 92),
    'Mina': (70, 80, 75)
}

total_marks = {}

for student, marks in students.items():
    total_marks[student] = sum(marks)

for student in sorted(total_marks):
    print(f"{student}: {total_marks[student]}")

qualified_students = set()

for student, total in total_marks.items():
    if total >= 240:
        qualified_students.add(student)

print()
print("Students scoring at least 240:", qualified_students)

highest_total = max(total_marks.values())

print("Highest total marks:", highest_total)

# --------------------------------------------------------
