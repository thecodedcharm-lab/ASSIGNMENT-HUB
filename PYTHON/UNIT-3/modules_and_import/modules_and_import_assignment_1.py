# ======================================================
# Q1. CREATE YOUR FIRST MODULE
# ======================================================

# Folder Structure:
#
# question_1/
#     main.py
#     greetings.py


# ---------------- greetings.py ----------------

def say_hello():
    return "Hello! Welcome to Python Modules."


# ---------------- main.py ----------------

import greetings

message = greetings.say_hello()

print(message)


# ======================================================
# Q2. IMPORT AND USE MULTIPLE FUNCTIONS
# ======================================================

# Folder Structure:
#
# question_2/
#     main.py
#     calculator.py


# ---------------- calculator.py ----------------

def add(a, b):
    return a + b


def subtract(a, b):
    return a - b


def multiply(a, b):
    return a * b


# ---------------- main.py ----------------

import calculator

num1 = int(input("Enter first number: "))
num2 = int(input("Enter second number: "))

addition = calculator.add(num1, num2)
subtraction = calculator.subtract(num1, num2)
multiplication = calculator.multiply(num1, num2)

print("\nAddition:", addition)
print("Subtraction:", subtraction)
print("Multiplication:", multiplication)


# ======================================================
# Q3. IMPORT SPECIFIC FUNCTIONS
# ======================================================

# Folder Structure:
#
# question_3/
#     main.py
#     number_utils.py


# ---------------- number_utils.py ----------------

def find_square(n):
    return n * n


def find_cube(n):
    return n * n * n


def find_double(n):
    return n * 2


# ---------------- main.py ----------------

from number_utils import find_square, find_cube, find_double

num = int(input("Enter a number: "))

print("\nSquare:", find_square(num))
print("Cube:", find_cube(num))
print("Double:", find_double(num))


# ======================================================
# Q4. USE AN ALIAS WHILE IMPORTING A MODULE
# ======================================================

# Folder Structure:
#
# question_4/
#     main.py
#     temperature.py


# ---------------- temperature.py ----------------

def celsius_to_fahrenheit(celsius):
    return (celsius * 9 / 5) + 32


def fahrenheit_to_celsius(fahrenheit):
    return (fahrenheit - 32) * 5 / 9


# ---------------- main.py ----------------

import temperature as temp

celsius = float(input("Enter temperature in Celsius: "))
fahrenheit = float(input("Enter temperature in Fahrenheit: "))

converted_fahrenheit = temp.celsius_to_fahrenheit(celsius)
converted_celsius = temp.fahrenheit_to_celsius(fahrenheit)

print(f"\n{celsius} Celsius = {converted_fahrenheit:.2f} Fahrenheit")
print(f"{fahrenheit} Fahrenheit = {converted_celsius:.2f} Celsius")


# ======================================================
# Q5. USE THE MATH STANDARD LIBRARY MODULE
# ======================================================

# Folder Structure:
#
# question_5/
#     main.py


# ---------------- main.py ----------------

import math

num = int(input("Enter a non-negative integer: "))

print("\nSquare Root:", math.sqrt(num))
print("Factorial:", math.factorial(num))
print("Value of PI:", math.pi)


# ======================================================
# Q6. GENERATE RANDOM NUMBERS USING A MODULE
# ======================================================

# Folder Structure:
#
# question_6/
#     main.py
#     otp_utils.py


# ---------------- otp_utils.py ----------------

import random

def generate_otp():
    return random.randint(1000, 9999)


# ---------------- main.py ----------------

import otp_utils

otp1 = otp_utils.generate_otp()
otp2 = otp_utils.generate_otp()
otp3 = otp_utils.generate_otp()

print("OTP 1:", otp1)
print("OTP 2:", otp2)
print("OTP 3:", otp3)


# ======================================================
# Q7. CREATE A DATE AND TIME MODULE
# ======================================================

# Folder Structure:
#
# question_7/
#     main.py
#     date_utils.py


# ---------------- date_utils.py ----------------

import datetime

def get_current_date():
    return datetime.date.today()


def get_current_year():
    return datetime.date.today().year


def get_current_time():
    return datetime.datetime.now().time()


# ---------------- main.py ----------------

import date_utils

current_date = date_utils.get_current_date()
current_year = date_utils.get_current_year()
current_time = date_utils.get_current_time()

print("Current Date:", current_date)
print("Current Year:", current_year)
print("Current Time:", current_time.strftime("%H:%M:%S"))


# ======================================================
# Q8. IMPORT A MODULE FROM ANOTHER FOLDER
# ======================================================

# Folder Structure:
#
# question_8/
#     main.py
#     utilities/
#         __init__.py
#         calculator.py


# ---------------- utilities/calculator.py ----------------

def add(a, b):
    return a + b


def subtract(a, b):
    return a - b


def multiply(a, b):
    return a * b


def divide(a, b):
    return a / b


# ---------------- utilities/__init__.py ----------------

# This file can remain empty.


# ---------------- main.py ----------------

from utilities import calculator

num1 = float(input("Enter first number: "))
num2 = float(input("Enter second number: "))

print("\nAddition:", calculator.add(num1, num2))
print("Subtraction:", calculator.subtract(num1, num2))
print("Multiplication:", calculator.multiply(num1, num2))
print("Division:", calculator.divide(num1, num2))


# ======================================================
# Q9. IMPORT SPECIFIC FUNCTIONS FROM ANOTHER FOLDER
# ======================================================

# Folder Structure:
#
# question_9/
#     main.py
#     student/
#         __init__.py
#         student_utils.py


# ---------------- student/student_utils.py ----------------

def calculate_total(m1, m2, m3):
    return m1 + m2 + m3


def calculate_percentage(total):
    return total / 300 * 100


def check_pass(m1, m2, m3):
    if m1 >= 33 and m2 >= 33 and m3 >= 33:
        return "Pass"
    else:
        return "Fail"


# ---------------- student/__init__.py ----------------

# This file can remain empty.


# ---------------- main.py ----------------

from student.student_utils import calculate_total, calculate_percentage, check_pass

name = input("Enter student name: ")

m1 = int(input("Enter marks in Python: "))
m2 = int(input("Enter marks in Java: "))
m3 = int(input("Enter marks in C: "))

total = calculate_total(m1, m2, m3)
percentage = calculate_percentage(total)
result = check_pass(m1, m2, m3)

print("\n----- STUDENT RESULT -----")
print("Name:", name)
print("Total Marks:", total)
print("Percentage:", percentage)
print("Result:", result)


# ======================================================
# Q10. GENERATE A SHOPPING BILL USING MULTIPLE FUNCTIONS
# ======================================================

# Folder Structure:
#
# question_10/
#     main.py
#     shopping_utils.py


# ---------------- shopping_utils.py ----------------

def calculate_subtotal(price, quantity):
    return price * quantity


def calculate_discount(subtotal):
    return subtotal * 10 / 100


def calculate_final_amount(subtotal, discount):
    return subtotal - discount


def display_bill(subtotal, discount, final_amount):
    print("\n----- SHOPPING BILL -----")
    print("Subtotal:", subtotal)
    print("Discount:", discount)
    print("Final Amount:", final_amount)


# ---------------- main.py ----------------

import shopping_utils

price = float(input("Enter product price: "))
quantity = int(input("Enter quantity: "))

subtotal = shopping_utils.calculate_subtotal(price, quantity)

discount = shopping_utils.calculate_discount(subtotal)

final_amount = shopping_utils.calculate_final_amount(subtotal, discount)

shopping_utils.display_bill(subtotal, discount, final_amount)


# ======================================================
# Q11. CREATE A NUMBER UTILITIES PACKAGE
# ======================================================

# Folder Structure:
#
# question_11/
#     main.py
#     number_tools/
#         __init__.py
#         basic.py
#         advanced.py


# ---------------- number_tools/basic.py ----------------

def is_even(n):
    if n % 2 == 0:
        return True
    else:
        return False


def is_odd(n):
    if n % 2 != 0:
        return True
    else:
        return False


def find_square(n):
    return n * n


# ---------------- number_tools/advanced.py ----------------

def find_factorial(n):
    factorial = 1

    for i in range(1, n + 1):
        factorial = factorial * i

    return factorial


def is_prime(n):
    if n <= 1:
        return False

    for i in range(2, n):
        if n % i == 0:
            return False

    return True


# ---------------- number_tools/__init__.py ----------------

# This file can remain empty.


# ---------------- main.py ----------------

from number_tools import basic, advanced

num = int(input("Enter a number: "))

print("\nEven:", basic.is_even(num))
print("Odd:", basic.is_odd(num))
print("Square:", basic.find_square(num))
print("Factorial:", advanced.find_factorial(num))
print("Prime:", advanced.is_prime(num))


# ======================================================
# Q12. MINI PROJECT: STUDENT REPORT CARD
# ======================================================

# Folder Structure:
#
# question_12/
#     main.py
#     student_utils/
#         __init__.py
#         marks.py
#         result.py
#         display.py


# ---------------- student_utils/marks.py ----------------

def calculate_total(m1, m2, m3):
    return m1 + m2 + m3


def calculate_percentage(total):
    return total / 300 * 100


# ---------------- student_utils/result.py ----------------

def check_pass(m1, m2, m3):
    if m1 >= 33 and m2 >= 33 and m3 >= 33:
        return "Pass"
    else:
        return "Fail"


def calculate_grade(percentage):
    if percentage >= 90:
        return "A+"

    elif percentage >= 75:
        return "A"

    elif percentage >= 60:
        return "B"

    elif percentage >= 40:
        return "C"

    else:
        return "F"


# ---------------- student_utils/display.py ----------------

def display_report(name, total, percentage, grade, result):
    print("\n========== STUDENT REPORT ==========")

    print("\nName:", name)
    print("Total Marks:", total)
    print(f"Percentage: {percentage:.2f}%")
    print("Grade:", grade)
    print("Result:", result)

    print("\n====================================")


# ---------------- student_utils/__init__.py ----------------

# This file can remain empty.


# ---------------- main.py ----------------

from student_utils.marks import calculate_total, calculate_percentage
from student_utils.result import check_pass, calculate_grade
from student_utils.display import display_report

name = input("Enter student name: ")

m1 = int(input("Enter marks in Python: "))
m2 = int(input("Enter marks in Java: "))
m3 = int(input("Enter marks in C: "))

total = calculate_total(m1, m2, m3)

percentage = calculate_percentage(total)

grade = calculate_grade(percentage)

result = check_pass(m1, m2, m3)

display_report(name, total, percentage, grade, result)
