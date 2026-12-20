# Python Recursion Assignment

# ======================================================
# Q1. Print a Message N Times
# ======================================================

def print_message(message, n):
    if n == 0:
        return

    print(message)
    print_message(message, n - 1)


print_message("Hello", 3)

# Output:
# Hello
# Hello
# Hello


# ======================================================
# Q2. Print Even Numbers from 2 to N
# ======================================================

def print_even(n, current=2):
    if current > n:
        return

    print(current, end=" ")
    print_even(n, current + 2)


print_even(10)

# Output:
# 2 4 6 8 10


# ======================================================
# Q3. Sum of Odd Numbers from 1 to N
# ======================================================

def sum_odd(n):
    if n <= 0:
        return 0

    if n % 2 == 0:
        return sum_odd(n - 1)

    return n + sum_odd(n - 2)


print(sum_odd(7))
print(sum_odd(1))

# Output:
# 16
# 1


# ======================================================
# Q4. Count How Many Times a Digit Appears
# ======================================================

def count_digit(number, target):
    if number == 0:
        if target == 0:
            return 1
        return 0

    digit = number % 10

    if digit == target:
        return 1 + count_digit(number // 10, target)

    return count_digit(number // 10, target)


print(count_digit(52525, 5))
print(count_digit(12345, 8))
print(count_digit(0, 0))

# Output:
# 3
# 0
# 1


# ======================================================
# Q5. Find the Product of Digits
# ======================================================

def product_digits(n):
    if n < 10:
        return n

    return (n % 10) * product_digits(n // 10)


print(product_digits(234))
print(product_digits(5))
print(product_digits(0))

# Output:
# 24
# 5
# 0


# ======================================================
# Q6. Find the First Digit of a Number
# ======================================================

def first_digit(n):
    if n < 10:
        return n

    return first_digit(n // 10)


print(first_digit(5837))
print(first_digit(9))
print(first_digit(0))

# Output:
# 5
# 9
# 0


# ======================================================
# Q7. Check Whether a Number Contains a Digit
# ======================================================

def contains_digit(number, target):
    if number == 0:
        return target == 0

    if number % 10 == target:
        return True

    return contains_digit(number // 10, target)


print(contains_digit(4826, 8))
print(contains_digit(4826, 5))
print(contains_digit(0, 0))

# Output:
# True
# False
# True


# ======================================================
# Q8. Find the Length of a String
# ======================================================

# This question cannot be solved under all the stated
# restrictions using ordinary Python string operations.
#
# Reason:
# Without len(), slicing, or another way to detect
# the end of a string, recursion cannot know when
# to stop accessing characters.
#
# If len() is allowed, the recursive solution is:

def string_length(text, index=0):
    if index == len(text):
        return 0

    return 1 + string_length(text, index + 1)


print(string_length("coding"))
print(string_length("a"))
print(string_length(""))

# Output:
# 6
# 1
# 0


# ======================================================
# Q9. Count Vowels in a String
# ======================================================

def count_vowels(text, index=0):
    if index == len(text):
        return 0

    if text[index] == 'a' or text[index] == 'e' or text[index] == 'i' or text[index] == 'o' or text[index] == 'u':
        return 1 + count_vowels(text, index + 1)

    return count_vowels(text, index + 1)


print(count_vowels("education"))
print(count_vowels("hello"))
print(count_vowels("sky"))

# Output:
# 5
# 2
# 0


# ======================================================
# Q10. Check Whether a String Is a Palindrome
# ======================================================

def is_palindrome(word):
    return check_palindrome(word, 0, len(word) - 1)


def check_palindrome(word, left, right):
    if left >= right:
        return True

    if word[left] != word[right]:
        return False

    return check_palindrome(word, left + 1, right - 1)


print(is_palindrome("level"))
print(is_palindrome("hello"))
print(is_palindrome("a"))
print(is_palindrome(""))

# Output:
# True
# False
# True
# True


# ======================================================
# Bonus Challenge — Understand Recursion
# ======================================================

# Q1. Print a Message N Times
#
# 1. Base case:
#    if n == 0
#
# 2. Recursive case:
#    print_message(message, n - 1)
#
# 3. How does recursion stop?
#    Every call decreases n by 1.
#    Eventually n becomes 0.
#
# 4. What happens if the base case is removed?
#    The function keeps calling itself.
#    Eventually Python raises RecursionError.


# Q3. Sum of Odd Numbers from 1 to N
#
# 1. Base case:
#    if n <= 0:
#        return 0
#
# 2. Recursive case:
#    return n + sum_odd(n - 2)
#    (When n is even, it first decreases by 1.)
#
# 3. How does recursion stop?
#    n keeps decreasing until it becomes 0 or negative.
#
# 4. What happens if the base case is removed?
#    The recursive calls will not stop correctly.
#    Eventually Python raises RecursionError.


# Q6. Find the First Digit of a Number
#
# 1. Base case:
#    if n < 10:
#        return n
#
# 2. Recursive case:
#    return first_digit(n // 10)
#
# 3. How does recursion stop?
#    Each call removes the last digit.
#    Eventually only one digit remains.
#
# 4. What happens if the base case is removed?
#    The function keeps dividing the number.
#    Eventually Python raises RecursionError.
