# Python Intermediate Recursion Assignments

# ======================================================
# Section 1 — Sum of Digits at Even Positions
# ======================================================

def sum_even_position_digits(n, position=1):
    if n == 0:
        return 0

    digit = n % 10

    if position % 2 == 0:
        return digit + sum_even_position_digits(n // 10, position + 1)
    else:
        return sum_even_position_digits(n // 10, position + 1)


print(sum_even_position_digits(583246))
print(sum_even_position_digits(7))

# Output:
# 12
# 0


# ======================================================
# Section 2 — Reverse a Number Without Converting It
# ======================================================

def reverse_number(n, reversed_num=0):
    if n == 0:
        return reversed_num

    digit = n % 10

    return reverse_number(n // 10, reversed_num * 10 + digit)


print(reverse_number(4827))
print(reverse_number(5))

# Output:
# 7284
# 5


# ======================================================
# Section 3 — Check Whether a String Is a Palindrome
# ======================================================

def is_palindrome(text):
    return check_palindrome(text, 0, len(text) - 1)


def check_palindrome(text, left, right):
    if left >= right:
        return True

    if text[left] != text[right]:
        return False

    return check_palindrome(text, left + 1, right - 1)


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
# Section 4 — Count a Character in a String
# ======================================================

def count_character(text, character):
    if text == "":
        return 0

    if text[0] == character:
        return 1 + count_character(text[1:], character)

    return count_character(text[1:], character)


print(count_character("programming", "m"))
print(count_character("banana", "a"))
print(count_character("hello", "z"))

# Output:
# 2
# 3
# 0


# ======================================================
# Section 5 — Find the Greatest Common Divisor
# ======================================================

def gcd(a, b):
    if b == 0:
        return a

    return gcd(b, a % b)


print(gcd(48, 18))
print(gcd(10, 5))
print(gcd(7, 3))

# Output:
# 6
# 5
# 1


# ======================================================
# Section 6 — Check Whether a Number Is Prime
# ======================================================

def is_prime(n):
    return check_divisor(n, 2)


def check_divisor(n, divisor):
    if divisor * divisor > n:
        return True

    if n % divisor == 0:
        return False

    return check_divisor(n, divisor + 1)


print(is_prime(29))
print(is_prime(15))
print(is_prime(2))

# Output:
# True
# False
# True


# ======================================================
# Section 7 — Remove All Occurrences of a Character
# ======================================================

def remove_character(text, character):
    if text == "":
        return ""

    if text[0] == character:
        return remove_character(text[1:], character)

    return text[0] + remove_character(text[1:], character)


print(remove_character("mississippi", "s"))
print(remove_character("banana", "a"))
print(remove_character("hello", "z"))

# Output:
# miippi
# bnn
# hello


# ======================================================
# Section 8 — Convert Decimal Number to Binary
# ======================================================

def decimal_to_binary(n):
    if n < 2:
        return str(n)

    return decimal_to_binary(n // 2) + str(n % 2)


print(decimal_to_binary(13))
print(decimal_to_binary(8))
print(decimal_to_binary(0))

# Output:
# 1101
# 1000
# 0


# ======================================================
# Section 9 — Check Whether a String Contains Only Digits
# ======================================================

def contains_only_digits(text):
    if text == "":
        return True

    if text[0] < '0' or text[0] > '9':
        return False

    return contains_only_digits(text[1:])


print(contains_only_digits("50291"))
print(contains_only_digits("123a"))
print(contains_only_digits("007"))

# Output:
# True
# False
# True


# ======================================================
# Section 10 — Find the Digital Root
# ======================================================

def digital_root(n):
    if n < 10:
        return n

    return digital_root(sum_digits(n))


def sum_digits(n):
    if n == 0:
        return 0

    return (n % 10) + sum_digits(n // 10)


print(digital_root(9875))
print(digital_root(123))
print(digital_root(7))

# Output:
# 2
# 6
# 7
