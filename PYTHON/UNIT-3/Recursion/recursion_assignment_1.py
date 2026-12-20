# Python Recursion — Practice Assignment Solutions

# ======================================================
# Section A — Understand Recursion
# ======================================================


# ------------------------------------------------------
# Q1. Predict the Output
# ------------------------------------------------------

def show(n):
    if n == 0:
        print("Stop")
        return

    print(n)
    show(n - 1)
    print(n)


show(2)

# Output:
# 2
# 1
# Stop
# 1
# 2


# ------------------------------------------------------
# Q2. Find the Base Case
# ------------------------------------------------------

def total(n):
    if n == 0:
        return 0

    return n + total(n - 1)

# Base case:
# if n == 0:
#     return 0
#
# Explanation:
# When n becomes 0, the function returns 0.
# It stops further recursive calls.
# This prevents infinite recursion.


# ------------------------------------------------------
# Q3. Find the Bug
# ------------------------------------------------------

def count(n):
    if n == 0:
        return

    count(n - 1)

# Incorrect line:
# count(n + 1)
#
# Correct line:
# count(n - 1)
#
# Explanation:
# n + 1 increases the value instead of decreasing it.
# Therefore, n never reaches 0 when starting from 2.


# ------------------------------------------------------
# Q4. Print or Return?
# ------------------------------------------------------

def answer(n):
    if n == 0:
        return 0

    n + answer(n - 1)


print(answer(3))

# Output:
# None
#
# Explanation:
# The expression n + answer(n - 1) is calculated,
# but its result is not returned.
# Python automatically returns None when there is
# no return statement.


# ======================================================
# Section B — Basic Recursive Problems
# ======================================================


# ------------------------------------------------------
# Q5. Count Down
# ------------------------------------------------------

def countdown(n):
    if n == 0:
        print("Done!")
        return

    print(n)
    countdown(n - 1)


countdown(3)

# Edge case:
# countdown(0)
#
# Output:
# Done!


# ------------------------------------------------------
# Q6. Count Up
# ------------------------------------------------------

def count_up(n):
    if n == 0:
        return

    count_up(n - 1)
    print(n)


count_up(4)

# Edge case:
# count_up(0)
#
# Output:
# Nothing is printed.


# ------------------------------------------------------
# Q7. Sum from 1 to n
# ------------------------------------------------------

def sum_to(n):
    if n == 0:
        return 0

    return n + sum_to(n - 1)


print(sum_to(5))
print(sum_to(0))

# Output:
# 15
# 0


# ------------------------------------------------------
# Q8. Factorial
# ------------------------------------------------------

def factorial(n):
    if n == 0:
        return 1

    return n * factorial(n - 1)


print(factorial(4))
print(factorial(0))

# Output:
# 24
# 1


# ------------------------------------------------------
# Q9. Sum of Digits
# ------------------------------------------------------

def digit_sum(n):
    if n == 0:
        return 0

    return (n % 10) + digit_sum(n // 10)


print(digit_sum(583))
print(digit_sum(7))
print(digit_sum(0))

# Output:
# 16
# 7
# 0


# ------------------------------------------------------
# Q10. Power
# ------------------------------------------------------

def power(base, exponent):
    if exponent == 0:
        return 1

    return base * power(base, exponent - 1)


print(power(2, 5))
print(power(9, 0))
print(power(3, 1))

# Output:
# 32
# 1
# 3


# ------------------------------------------------------
# Q11. Count Digits
# ------------------------------------------------------

def count_digits(n):
    if n < 10:
        return 1

    return 1 + count_digits(n // 10)


print(count_digits(5382))
print(count_digits(6))
print(count_digits(0))

# Output:
# 4
# 1
# 1


# ======================================================
# Section C — Apply and Analyze
# ======================================================


# ------------------------------------------------------
# Q12. Reverse a Number as a String
# ------------------------------------------------------

def reverse_text(text):
    if len(text) <= 1:
        return text

    return reverse_text(text[1:]) + text[0]


print(reverse_text("cat"))
print(reverse_text("a"))
print(reverse_text(""))

# Output:
# tac
# a
# (empty string)


# ------------------------------------------------------
# Q13. Fibonacci Number
# ------------------------------------------------------

def fibonacci(n):
    if n == 0:
        return 0

    if n == 1:
        return 1

    return fibonacci(n - 1) + fibonacci(n - 2)


print(fibonacci(0))
print(fibonacci(1))
print(fibonacci(6))

# Output:
# 0
# 1
# 8


# ------------------------------------------------------
# Q14. Find the Maximum Digit
# ------------------------------------------------------

def max_digit(n):
    if n < 10:
        return n

    last_digit = n % 10
    remaining_max = max_digit(n // 10)

    if last_digit > remaining_max:
        return last_digit
    else:
        return remaining_max


print(max_digit(4729))
print(max_digit(555))
print(max_digit(0))

# Output:
# 9
# 5
# 0


# ------------------------------------------------------
# Q15. Trace the Return Values
# ------------------------------------------------------

def mystery(n):
    if n <= 1:
        return n

    return mystery(n - 1) + mystery(n - 2)


print(mystery(4))
print(mystery(0))
print(mystery(1))
print(mystery(2))

# Output:
# 3
# 0
# 1
# 1
#
# Return calculation:
#
# mystery(4)
# = mystery(3) + mystery(2)
#
# = 2 + 1
#
# = 3
#
# mystery(0) = 0
# mystery(1) = 1
# mystery(2) = mystery(1) + mystery(0)
#            = 1 + 0
#            = 1


# ======================================================
# Section D — Edge Cases and Debugging
# ======================================================


# ------------------------------------------------------
# Q16. Fix the Factorial
# ------------------------------------------------------

def factorial(n):
    if n == 0:
        return 1

    return n * factorial(n - 1)


print(factorial(4))
print(factorial(0))

# Output:
# 24
# 1
#
# Fix:
# Change return 0 to return 1.
#
# Explanation:
# The factorial of 0 is 1.
# Therefore, the base case must return 1.


# ------------------------------------------------------
# Q17. Make Progress
# ------------------------------------------------------

def stop_at_zero(n):
    if n == 0:
        return

    stop_at_zero(n - 1)


stop_at_zero(5)

# Fix:
# Change stop_at_zero(n) to stop_at_zero(n - 1).
#
# Explanation:
# The recursive call must decrease n.
# This allows n to eventually reach 0.


# ------------------------------------------------------
# Q18. State the Limitation
# ------------------------------------------------------

# Answer:
#
# If a recursive function makes too many nested calls,
# Python may raise a RecursionError.
#
# Error name:
# RecursionError: maximum recursion depth exceeded
#
# A loop may be a better choice for very large
# counting tasks because loops do not create a new
# recursive function call for every number.
