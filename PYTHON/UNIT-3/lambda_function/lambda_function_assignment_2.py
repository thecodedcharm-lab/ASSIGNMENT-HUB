# Python Assignment: Lambda Functions

# ======================================================
# Q1. Add Two Numbers
# ======================================================

add = lambda a, b: a + b

print(add(10, 20))

# Output:
# 30


# ======================================================
# Q2. Find the Square
# ======================================================

square = lambda n: n * n

print(square(6))

# Output:
# 36


# ======================================================
# Q3. Find the Cube
# ======================================================

cube = lambda n: n * n * n

print(cube(3))

# Output:
# 27


# ======================================================
# Q4. Check Even or Odd
# ======================================================

even_odd = lambda n: "Even" if n % 2 == 0 else "Odd"

print(even_odd(7))

# Output:
# Odd


# ======================================================
# Q5. Find the Greater Number
# ======================================================

greater = lambda a, b: a if a > b else b

print(greater(45, 32))

# Output:
# 45


# ======================================================
# Q6. Convert Celsius to Fahrenheit
# ======================================================

celsius_to_fahrenheit = lambda c: (c * 9 / 5) + 32

print(celsius_to_fahrenheit(25))

# Output:
# 77.0


# ======================================================
# Q7. Calculate the Length of a String
# ======================================================

string_length = lambda text: len(text)

print(string_length("Python"))

# Output:
# 6


# ======================================================
# Q8. Convert a String to Uppercase
# ======================================================

uppercase = lambda text: text.upper()

print(uppercase("hello world"))

# Output:
# HELLO WORLD


# ======================================================
# Q9. Find the Last Character
# ======================================================

last_character = lambda text: text[-1]

print(last_character("Coding"))

# Output:
# g


# ======================================================
# Q10. Calculate the Final Price
# ======================================================

final_price = lambda price, discount: price - (price * discount / 100)

print(final_price(1000, 10))

# Output:
# 900.0
