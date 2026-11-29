# Python Functions — Practice Assignment
# Parameters, Arguments, Return Values, Default and Keyword Arguments

# Part A — Output Guessing Questions

# Section 1 — Parameters, Arguments, and Basic Return Values

# Q1. Function Call with Two Arguments

def show_details(name, age):
    print("Name:", name)
    print("Age:", age)

show_details("Riya", 19)
show_details("Aman", 20)

# Name: Riya
# Age: 19
# Name: Aman
# Age: 20

# Q2. Returning a Value

def calculate_sum(a, b):
    return a + b


answer = calculate_sum(12, 8)
print("Answer:", answer)
print(calculate_sum(5, 7))

# Answer: 20
# 12


# Q3. Return Does Not Mean Print

def multiply(a, b):
    result = a * b
    return result


multiply(4, 5)
print("Function completed")

# Function completed


# Q4. Using a Returned Value in Another Calculation

def square(number):
    return number * number


result = square(5)
final_result = result + 10

print(result)
print(final_result)

# 25
# 35


# Q5. Returning Multiple Values

def calculate(number):
    return number + 5, number * 2


first, second = calculate(10)

print(first)
print(second)
print(first + second)

# 15
# 20
# 35


# Section 2 — Returning Values and Reusing Them

# Q6. Calling a Function More Than Once

def get_price(price, quantity):
    return price * quantity


bill_1 = get_price(50, 3)
bill_2 = get_price(20, 4)

print("Bill 1:", bill_1)
print("Bill 2:", bill_2)
print("Total:", bill_1 + bill_2)

# Bill 1: 150
# Bill 2: 80
# Total: 230


# Q7. Function Call Inside Another Function Call

def add(a, b):
    return a + b


def double(number):
    return number * 2


answer = double(add(5, 3))
print(answer)

# 16


# Q8. Returning Two Calculated Values

def rectangle(length, breadth):
    area = length * breadth
    perimeter = 2 * (length + breadth)
    return area, perimeter


a, p = rectangle(6, 4)

print("Area:", a)
print("Perimeter:", p)

# Area: 24
# Perimeter: 20


# Q9. Using the Same Returned Value Twice

def get_discount(price):
    return price * 10 / 100


discount = get_discount(500)
final_price = 500 - discount

print("Discount:", discount)
print("Final price:", final_price)
print("Double discount:", discount * 2)

# Discount: 50.0
# Final price: 450.0
# Double discount: 100.0


# Q10. Difference Between Print and Return

def first_function(number):
    print(number * 2)


def second_function(number):
    return number * 2


result_1 = first_function(6)
result_2 = second_function(6)

print("First result:", result_1)
print("Second result:", result_2)

# 12
# First result: None
# Second result: 12


# Section 3 — Default Argument

# Q11. Using a Default Argument

def greet(name, message="Welcome"):
    print(message, name)


greet("Rohan")
greet("Meera", "Good Morning")

# Welcome Rohan
# Good Morning Meera


# Q12. Default Value Is Used Only When an Argument Is Not Supplied

def calculate_bill(units, rate=5):
    return units * rate


print(calculate_bill(10))
print(calculate_bill(10, 8))
print(calculate_bill(5))

# 50
# 80
# 25


# Q13. Multiple Default Parameters

def calculate_salary(basic, bonus=1000, deduction=500):
    return basic + bonus - deduction


print(calculate_salary(20000))
print(calculate_salary(20000, 3000))
print(calculate_salary(20000, 3000, 1000))

# 20500
# 22500
# 22000


# Q14. Default Parameter and Returned Value

def calculate_total(price, quantity=2):
    total = price * quantity
    return total


amount = calculate_total(150)
print(amount)

amount = calculate_total(150, 4)
print(amount)

# 300
# 600


# Q15. Default Parameters with a String

def make_message(name, course="Python", institute="ABC College"):
    return name + " is learning " + course + " at " + institute


print(make_message("Asha"))
print(make_message("Kabir", "Java"))
print(make_message("Neha", "C++", "XYZ Institute"))

# Asha is learning Python at ABC College
# Kabir is learning Java at ABC College
# Neha is learning C++ at XYZ Institute


# Section 4 — Keyword Arguments

# Q16. Passing Arguments by Keyword

def student(name, age, course):
    print(name)
    print(age)
    print(course)


student(age=18, course="B.Tech", name="Arjun")

# Arjun
# 18
# B.Tech


# Q17. Keyword Arguments in a Different Order

def calculate(a, b, c):
    return a + b * c


print(calculate(c=4, a=2, b=3))
print(calculate(b=5, c=2, a=10))

# 14
# 20


# Q18. Keyword Arguments with Return Values

def calculate_amount(price, quantity, discount):
    total = price * quantity
    return total - discount


amount = calculate_amount(discount=50, quantity=3, price=200)
print("Payable amount:", amount)

# Payable amount: 550


# Section 5 — Combining Positional, Keyword, and Default Arguments

# Q19. Positional Arguments with a Default Parameter

def order(item, quantity=1, price=100):
    return quantity * price


print(order("Pen"))
print(order("Notebook", 3))
print(order("Bag", 2, 500))

# 100
# 300
# 1000


# Q20. Positional and Keyword Arguments Together

def introduce(name, age, city):
    print(name, "is", age, "years old and lives in", city)


# Total: 200


# Q23. Returning a Value vs Displaying a Value

def calculate_square(number):
    return number * number


result = calculate_square(6)
print("Square:", result)

# Square: 36


# Q24. Wrong Default Argument Placement

def calculate_price(price, quantity=1):
    return price * quantity


print(calculate_price(100))
print(calculate_price(100, 3))

# 100
# 300


# Q25. Incorrect Keyword Argument Name

def calculate_total(price, quantity):
    return price * quantity


result = calculate_total(price=80, quantity=5)
print("Total:", result)

# Total: 400


# Q26. Positional Argument After a Keyword Argument

def display_student(name, age, course):
    print("Name:", name)
    print("Age:", age)
    print("Course:", course)


display_student("Riya", age=19, course="B.Tech")

# Name: Riya
# Age: 19
# Course: B.Tech


# Q27. Incorrect Default Value Calculation

def calculate_bill(amount, tax=5):
    tax_amount = amount * tax / 100
    return amount + tax_amount


print("Bill:", calculate_bill(1000))

# Bill: 1050.0


# Q28. Incorrect Order of Positional Arguments
result = calculate_total(price=80, quantity=5)
print("Total:", result)

# Total: 400


# Q26. Positional Argument After a Keyword Argument

def display_student(name, age, course):
    print("Name:", name)
    print("Age:", age)
    print("Course:", course)


display_student("Riya", age=19, course="B.Tech")

# Name: Riya
# Age: 19
# Course: B.Tech


# Q27. Incorrect Default Value Calculation

def calculate_bill(amount, tax=5):
    tax_amount = amount * tax / 100
    return amount + tax_amount


print("Bill:", calculate_bill(1000))

# Bill: 1050.0


# Q28. Incorrect Order of Positional Arguments

def calculate_final_price(price, discount):
    discount_amount = price * discount / 100
    return price - discount_amount


price = 1000
discount = 10

result = calculate_final_price(price, discount)
print("Final price:", result)

# Final price: 900.0


# Q29. Incorrectly Combining Default and Keyword Arguments

def calculate_delivery(amount, delivery_charge=40):
    return amount + delivery_charge


total = calculate_delivery(amount=500, delivery_charge=60)
print("Final amount:", total)

# Final amount: 560


# Q30. Multiple Returned Values Assigned Incorrectly

def calculate_marks(mark_1, mark_2, mark_3):
    total = mark_1 + mark_2 + mark_3
    average = total / 3
    return total, average


total, average = calculate_marks(70, 80, 90)

print("Total:", total)
print("Average:", average)

# Total: 240
# Average: 80.0

# Part C — Statement-Based Programming Questions

# Q31. Shopping Bill Calculator

def calculate_bill(price, quantity):
    Total_Bill = price * quantity
    return Total_Bill

bill_1 = calculate_bill(50, 3)
bill_2 = calculate_bill(120, 2)
bill_3 = calculate_bill(75, 4)

print("Bill 1:", bill_1)
print("Bill 2:", bill_2)
print("Bill 3:", bill_3)

# Bill 1: 150
# Bill 2: 240
# Bill 3: 300

# Q32. Convert Minutes into Hours and Minutes

def convert_time(total_minutes):
    total_hours=total_minutes//60
    remaining_minutes=total_minutes%60
    return total_hours, remaining_minutes

hours, minutes = convert_time(135)
print("Hours:", hours)
print("Minutes:", minutes)

hours, minutes = convert_time(60)
print("Hours:", hours)
print("Minutes:", minutes)

hours, minutes = convert_time(245)
print("Hours:", hours)
print("Minutes:", minutes)

hours, minutes = convert_time(48)
print("Hours:", hours)
print("Minutes:", minutes)

# Hours: 2
# Minutes: 15
# Hours: 1
# Minutes: 0
# Hours: 4
# Minutes: 5
# Hours: 0
# Minutes: 48

# Q33. Calculate Total and Average Marks

def calculate_marks(mark_1, mark_2, mark_3):
    total_mark = mark_1+mark_2+mark_3
    average_mark = total_mark/3
    return total_mark,average_mark

total,Avg = calculate_marks(70, 80, 90)
print ("Expected Total :",total)
print ("Expected Average :",Avg)

total,Avg = calculate_marks(45, 55, 65)
print ("Expected Total :",total)
print ("Expected Average :",Avg)

total,Avg = calculate_marks(100, 90, 80)
print ("Expected Total :",total)
print ("Expected Average :",Avg)

# Expected Total : 240
# Expected Average : 80.0
# Expected Total : 165
# Expected Average : 55.0
# Expected Total : 270
# Expected Average : 90.0

# Q34. Find the Final Price After Discount

def calculate_final_price(price, discount):
    Discount_Amount = price * discount / 100
    Final_Price = price - Discount_Amount
    print ("Price :", price)
    print ("Discount % :", discount)
    print ("Expected Discount :", Discount_Amount)
    return Final_Price

finalPrice = calculate_final_price(1000,10)
print("Expected final price :" , finalPrice)

finalPrice = calculate_final_price(2500,20)
print("Expected final price :" , finalPrice)

finalPrice = calculate_final_price(800,5)
print("Expected final price :" , finalPrice)

# Price : 1000
# Discount % : 10
# Expected Discount : 100.0
# Expected final price : 900.0

# Price : 2500
# Discount % : 20
# Expected Discount : 500.0
# Expected final price : 2000.0

# Price : 800
# Discount % : 5
# Expected Discount : 40.0
# Expected final price : 760.0

# Q35. Movie Ticket Booking

def calculate_ticket_price(number_of_tickets, price_per_ticket=200):
    total_price = number_of_tickets*price_per_ticket
    print("Number of tickets :",number_of_tickets)
    print("Price per ticket :", price_per_ticket)
    return total_price

total = calculate_ticket_price(2)
print("Expected total :",total)
print()

total = calculate_ticket_price(4)
print("Expected total :",total)
print()

total = calculate_ticket_price(3,250)
print("Expected total :",total)
print()

total = calculate_ticket_price(5,150)
print("Expected total :",total)
print()

# Number of tickets : 2
# Price per ticket : 200
# Expected total : 400

# Number of tickets : 4
# Price per ticket : 200
# Expected total : 800

# Number of tickets : 3
# Price per ticket : 250
# Expected total : 750

# Number of tickets : 5
# Price per ticket : 150
# Expected total : 750

# Q36. Employee Salary Calculator

def calculate_salary(basic_salary, bonus=1500, deduction=500):
    Final_Salary = basic_salary + bonus - deduction
    print("Basic salary :",basic_salary)
    print("Bonus :",bonus)
    print("Deduction :",deduction)
    return Final_Salary

final = calculate_salary(20000)
print("Expected salary :",final)
print()

final = calculate_salary(25000,3000,500)
print("Expected salary :",final)
print()

final = calculate_salary(30000,4000,1000)
print("Expected salary :",final)
print()

# Basic salary : 20000
# Bonus : 1500
# Deduction : 500
# Expected salary : 21000

# Basic salary : 25000
# Bonus : 3000
# Deduction : 500
# Expected salary : 27500

# Basic salary : 30000
# Bonus : 4000
# Deduction : 1000
# Expected salary : 33000

# Q37. Student Profile

def display_profile(name, age, city, course):
    print("--------- STUDENT PROFILE ---------")
    print("Name   :", name)
    print("Age    :", age)
    print("City   :", city)
    print("Course :", course)
    print("-----------------------------------")


display_profile(name="Riya", age=18, city="Ahmedabad", course="B.Tech")
display_profile(course="BCA", city="Surat", age=20, name="Aman")
display_profile(name="Neha", age=19, city="Vadodara", course="B.Sc")


# --------- STUDENT PROFILE ---------
# Name   : Riya
# Age    : 18
# City   : Ahmedabad
# Course : B.Tech
# -----------------------------------
# --------- STUDENT PROFILE ---------
# Name   : Aman
# Age    : 20
# City   : Surat
# Course : BCA
# -----------------------------------
# --------- STUDENT PROFILE ---------
# Name   : Neha
# Age    : 19
# City   : Vadodara
# Course : B.Sc
# -----------------------------------


# Q38. Mobile Recharge Calculator

def recharge_details(customer_name, amount, validity=28, data_per_day=1.5):
    print("Customer Name:", customer_name)
    print("Recharge Amount:", amount)
    print("Validity:", validity, "days")
    print("Data Per Day:", data_per_day, "GB")
    print()


recharge_details("Rohan", 299)
recharge_details("Priya", 399, 56)
recharge_details("Aman", 199, data_per_day=2.0)
recharge_details(customer_name="Neha", amount=599, data_per_day=3.0, validity=84)

# Customer Name: Rohan
# Recharge Amount: 299
# Validity: 28 days
# Data Per Day: 1.5 GB
#
# Customer Name: Priya
# Recharge Amount: 399
# Validity: 56 days
# Data Per Day: 1.5 GB
#
# Customer Name: Aman
# Recharge Amount: 199
# Validity: 28 days
# Data Per Day: 2.0 GB
#
# Customer Name: Neha
# Recharge Amount: 599
# Validity: 84 days
# Data Per Day: 3.0 GB


# Q39. Online Order Summary

def create_order(item_name, quantity, price_per_item=100, delivery_charge=40):
    item_cost = quantity * price_per_item
    final_amount = item_cost + delivery_charge
    return item_cost, final_amount


item_cost, final_amount = create_order("Pen", 5)
print("Item:", "Pen")
print("Item Cost:", item_cost)
print("Final Amount:", final_amount)

item_cost, final_amount = create_order("Book", 2, price_per_item=150)
print("Item:", "Book")
print("Item Cost:", item_cost)
print("Final Amount:", final_amount)

item_cost, final_amount = create_order("Bag", 1, price_per_item=800, delivery_charge=60)
print("Item:", "Bag")
print("Item Cost:", item_cost)
print("Final Amount:", final_amount)

item_cost, final_amount = create_order("Bottle", 3, delivery_charge=30, price_per_item=120)
print("Item:", "Bottle")
print("Item Cost:", item_cost)
print("Final Amount:", final_amount)

# Item: Pen
# Item Cost: 500
# Final Amount: 540
# Item: Book
# Item Cost: 300
# Final Amount: 340
# Item: Bag
# Item Cost: 800
# Final Amount: 860
# Item: Bottle
# Item Cost: 360
# Final Amount: 390


# Q40. Calculate Course Fee

def calculate_course_fee(course_name, base_fee, discount=10, registration_charge=500):
    discount_amount = base_fee * discount / 100
    fee_after_discount = base_fee - discount_amount
    final_payable_fee = fee_after_discount + registration_charge
    return discount_amount, final_payable_fee


discount_amount, final_fee = calculate_course_fee("Python", 10000)
print("Course:", "Python")
print("Discount:", discount_amount)
print("Final Payable Fee:", final_fee)

discount_amount, final_fee = calculate_course_fee("Java", 15000, discount=20)
print("Course:", "Java")
print("Discount:", discount_amount)
print("Final Payable Fee:", final_fee)

discount_amount, final_fee = calculate_course_fee("Web Development", 20000, discount=15, registration_charge=1000)
print("Course:", "Web Development")
print("Discount:", discount_amount)
print("Final Payable Fee:", final_fee)

discount_amount, final_fee = calculate_course_fee("Data Science", 25000, registration_charge=1500, discount=25)
print("Course:", "Data Science")
print("Discount:", discount_amount)
print("Final Payable Fee:", final_fee)

# Course: Python
# Discount: 1000.0
# Final Payable Fee: 9500.0
# Course: Java
# Discount: 3000.0
# Final Payable Fee: 12500.0
# Course: Web Development
# Discount: 3000.0
# Final Payable Fee: 18000.0
