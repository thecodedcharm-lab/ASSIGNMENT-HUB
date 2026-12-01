# # PYTHON ASSIGNMENT — VARIABLE SCOPE AND LIFETIME

# # Section A — Predict the Output (Q1–Q18)

# # Q1. Local Variable in a Function

# def show_number():
#     number = 5
#     number = number + 1
#     print(number)

# show_number()    # 6
# show_number()    # 6


# # Q2. Local and Global Variables with the Same Name

# number = 100

# def show_number():
#     number = 50
#     print("Inside:", number)

# show_number()
# print("Outside:", number)

# # Inside: 50
# # Outside: 100

# # Q3. Reading a Global Variable

# college = "ABC College"

# def display():
#     print("Welcome to", college)

# display()
# print(college)
# # Welcome to ABC College
# # ABC College

# # Q4. Reading a Global Variable Before Assigning the Same Name Locally

# x = 10

# def demo():
#     print(x)
#     # x = 20

# demo()
# # Error

# # Q5. Using a Different Local Variable Name

# x = 10

# def demo():
#     print(x)
#     local_x = 20
#     print(local_x)

# demo()
# print(x)

# # 10
# # 20
# # 10

# # Q6. Updating a Global Variable

# score = 15

# def update_score():
#     global score
#     score = score + 5
#     print("Inside:", score)

# update_score()
# print("Outside:", score)
# # Inside: 20
# # Outside: 20

# # Q7. Local Variables in Different Functions

# def first():
#     value = 10
#     print(value)

# def second():
#     value = 25
#     print(value)

# first()
# second()
# first()

# 10
# 25
# 10

# # Q8. Variable Created Inside an if Block

# if True:
#     message = "Python is easy"

# print(message)
# # Python is easy

# # Q9. Variable Created Inside a for Loop

# for number in range(4):
#     pass

# print(number)
# # 3

# # Q10. An Existing Variable Used by a for Loop

# number = 100

# for number in range(2, 5):
#     pass

# print(number)
# # 4

# # Q11. A Loop That Does Not Execute
# # count = 100                # fix
# for count in range(0):
#     pass

# print(count)
# # NameError: name 'count' is not defined.


# # Q12. Variable Created Inside a while Loop
# count = 1

# while count <= 4:
#     last_value = count * 2
#     count += 1

# print(last_value)
# # 8

# Q13. A while Loop That Does Not Execute

# count = 5
# # result = 1                        # fix
# while count < 5:
#     result = count * 10

# print(result)
# # NameError: name 'result' is not defined


# # Q14. Loop Variable Inside a Function

# def calculate():
#     for number in range(3):
#         pass

#     print(number)

# calculate()
# # 2


# # Q15. Accessing a Function's Local Variable Outside the Function

# def calculate():
#     result = 25
#     print(result)

# calculate() # 25
# # print(result) error result is not defined


# # Q16. Nested Function and Enclosing Scope

# def outer():
#     number = 40

#     def inner():
#         print(number)

#     inner()

# outer()
# # 40


# # Q17. Local, Enclosing, and Global Variables

# value = 100

# def outer():
#     value = 50

#     def inner():
#         value = 20
#         print("Inner:", value)

#     inner()
#     print("Outer:", value)

# outer()
# print("Global:", value)


# # Inner: 20
# # Outer: 50
# # Global:100

# # Q18. Updating an Enclosing Variable with nonlocal

# def outer():
#     count = 5

#     def inner():
#         nonlocal count
#         count = count + 3
#         print("Inner:", count)

#     inner()
#     print("Outer:", count)

# outer()

# # Inner: 8
# # Outer: 8

# Section B — Statement-Based Programming Questions (Q19–Q35)

# # Q19. Personal Greeting Function

# def greet_student():
#     student_name = "Rahul"
#     print(f"Welcome to Python, {student_name}!")


# greet_student()
# greet_student()
# # Welcome to Python, Rahul!
# # Welcome to Python, Rahul!

# # Q20. Simple Calculator Using Functions


# def add(a, b):
#     result = a + b
#     print("Addition:", result)


# def subtract(a, b):
#     result = a - b
#     print("Subtraction:", result)


# def multiply(a, b):
#     result = a * b
#     print("Multiplication:", result)


# def divide(a, b):
#     if b == 0:
#         print("Division: Cannot divide by zero")
#     else:
#         result = a / b
#         print("Division:", result)


# num1 = 12
# num2 = 4

# add(num1, num2)
# subtract(num1, num2)
# multiply(num1, num2)
# divide(num1, num2)

# # Addition: 16
# # Subtraction: 8
# # Multiplication: 48
# # Division: 3.0

# # Q21. Student Marks and Result Display

# def display_result(name, marks):
#     percentage = (marks / 100) * 100
#     print("Student:", name)
#     print("Marks:", marks)
#     print("Percentage:", percentage)
#     print()


# display_result("Aarav", 85)
# display_result("Diya", 92)
# display_result("Kabir", 76)

# # Student: Aarav
# # Marks: 85
# # Percentage: 85.0

# # Student: Diya
# # Marks: 92
# # Percentage: 92.0

# # Student: Kabir
# # Marks: 76
# # Percentage: 76.0

# # Q22. Counter Using a Global Variable

# visitor_count=0
# def record_visit():
#     global visitor_count
#     visitor_count+=1
#     print("Updated visitor count:", visitor_count)

# record_visit()
# record_visit()
# record_visit()
# record_visit()
# record_visit()

# print("Total visitors:", visitor_count)

# # Updated visitor count: 1
# # Updated visitor count: 2
# # Updated visitor count: 3
# # Updated visitor count: 4
# # Updated visitor count: 5
# # Total visitors: 5

# # Q23. Shopping Cart Total Using a Global Variable

# total_amount = 0

# def add_item(price):
#     global total_amount
#     total_amount += price
#     print("Updated total:", total_amount)


# add_item(250)
# add_item(120)
# add_item(80)
# add_item(150)

# print("Final bill:", total_amount)

# # Updated total: 250
# # Updated total: 370
# # Updated total: 450
# # Updated total: 600
# # Final bill: 600

# Q24. Temperature Conversion Functions

def celsius_to_fahrenheit(celsius):
    scaled = celsius * 9 / 5
    fahrenheit = scaled + 32
    print(f"{celsius}°C = {fahrenheit}°F")


def fahrenheit_to_celsius(fahrenheit):
    shifted = fahrenheit - 32
    celsius = shifted * 5 / 9
    print(f"{fahrenheit}°F = {celsius}°C")


celsius_to_fahrenheit(0)
celsius_to_fahrenheit(25)
celsius_to_fahrenheit(100)

fahrenheit_to_celsius(32)
fahrenheit_to_celsius(77)
fahrenheit_to_celsius(212)

# 0°C = 32.0°F
# 25°C = 77.0°F
# 100°C = 212.0°F
# 32°F = 0.0°C
# 77°F = 25.0°C
# 212°F = 100.0°C

# Q29. Bank Account with a Nested Function


# # Q30. Bank Deposit and Withdrawal Using nonlocal
# def bank_account():
#     balance = 5000

#     def deposit(amount):
#         nonlocal balance
#         if amount > 0:
#             balance += amount
#             print(f"Deposited ₹{amount}. Current balance: ₹{balance}")

#     def withdraw(amount):
#         nonlocal balance
#         if 0 < amount <= balance:
#             balance -= amount
#             print(f"Withdrew ₹{amount}. Current balance: ₹{balance}")
#         else:
#             print(f"Insufficient funds or invalid amount for withdrawal of ₹{amount}.")

#     deposit(1000)
#     deposit(3000)
#     withdraw(6000)


# bank_account()
