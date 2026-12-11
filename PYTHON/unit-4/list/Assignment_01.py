# Python Assignment: Lists
# Section A: List Basics and Indexing

# Q1. Create and Display a List
student_details = ["Aarav", 18, "B.Tech", 1]

print("Student details:",student_details)
print("Data type :",type(student_details))
print("Number of elements :",len(student_details))

# Q2. Access Elements Using Positive and Negative Indexing
languages = ["Python", "Java", "C", "C++", "JavaScript", "PHP"]
print("First element:",languages[0])
print("Third element:",languages[2])
print("Last element: ",languages[-1])
print("Second-last element:",languages[-2])
print("Element at index -4: ",languages[-4])

# Q3. Modify List Elements
cities = ["Delhi", "Mumbai", "Pune", "Jaipur", "Surat", "Kolkata"]
cities[1]="Ahmedabad"
cities[-1]="Chennai"
print(cities)

# Q4. List Slicing Practice
numbers = [10, 20, 30, 40, 50, 60, 70, 80]
print("First four: ",numbers[0:4])
print("Index 2 to 5: ",numbers[2:6])
print("Last three: ",numbers[-1:-4:-1])
print("Alternate elements: ",numbers[::2])
print("Reverse: ",numbers[::-1])

# Section B: Loops and List Processing

# Q5. Display Each Element with Its Index

numbers = [8, 12, 16, 20, 24]

for j in range(0,len(numbers)):
    print ("Index",j,":",numbers[j])

i=0
while(i<len(numbers)):
    print ("Index",i,":",numbers[i])
    i+=1

# Q6. Calculate Sum and Average

marks = [78, 85, 92, 66, 89]
sum = 0
i = 0

while (i<len(marks)):
    sum += marks[i]
    i+=1
print("Total marks:",sum)
print("Average marks:",sum/len(marks))

# Q7. Create a Reverse Number String

digits = [1, 2, 3, 4, 5, 6]
i = len(digits) - 1
print("Reverse number :",end="")
while i >= 0:
    print(digits[i], end="")
    i -= 1
print()
# Q8. Display Even Elements in Reverse Order

numbers = [1, 2, 3, 4, 5, 6, 7, 8]
result = ""

for i in range(len(numbers) - 1, -1, -1):
  if numbers[i] % 2 == 0:
    result += str(numbers[i])

print("Even numbers in reverse order:", result)       

# Q9. Count Positive, Negative, and Zero Values

numbers = [10, -4, 0, 8, -2, 0, 5]
positive_count = 0
negative_count = 0
zero_count = 0
for i in range(len(numbers) - 1, -1, -1):
    if numbers[i]>0:
        positive_count+=1
    elif numbers [i]<0:
        negative_count+=1
    else:
        zero_count+=1
print("Positive numbers :", positive_count)
print("Negative numbers :",negative_count)
print("Zeros :", zero_count)

# Section C: Previous Concepts + Lists

# Q10. Separate Even and Odd Values into Two Lists

numbers = [3, 8, 1, 6, 9, 4]
even_list = []
odd_list = []

for num in numbers:
    if num % 2 == 0:
        even_list+= [num]
    else:
        odd_list+= [num]

print("Even list:", even_list)
print("Odd list:", odd_list)

# Q11. Find the Largest and Smallest Elements

numbers = [14, 5, 29, -3, 18, 10]
smallest = 1000
largest = -1000
for i in range(len(numbers) - 1, -1, -1):
    if numbers[i]<smallest:
        smallest=numbers[i]
    if numbers[i]>largest:
        largest=numbers[i]
print("Largest: ",largest)
print("Smallest:",smallest)

# Q12. Check Whether a List Is a Palindrome
first = [1, 2, 3, 2, 1]
second = [1, 2, 2, 3]

is_first_palindrome = first == first[::-1]
is_second_palindrome = second == second[::-1]

print("First list is a palindrome:", is_first_palindrome)
print("Second list is a palindrome:", is_second_palindrome)

# Q13. Compare Two Lists

first = [10, 20, 30, 40]
second = [10, 20, 30, 40]
third = [10, 20, 40, 30]

print("first == second:",first == second)
print("first == third:",first == third)
print("second == third:",second == third)

# Q14. Understand Equality and Identity

first = []
second = []
third = first

print ("first == second :",first == second)
print ("first is second :",first is second)
print ("first == third :",first == third)
print ("first is third :",first is third)

# == checks whether values are equal. 
# - is checks whether two variables refer to the same object.

# Q15. Create a List Without Duplicate Values

numbers = [2, 4, 2, 5, 4, 6, 5, 7]
unique_numbers = []

for num in numbers:
  if num not in unique_numbers:
    unique_numbers = unique_numbers + [num]

print("Original list:", numbers)
print("List without duplicates:", unique_numbers)
