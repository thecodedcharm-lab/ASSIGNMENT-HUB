# Sets in Python

# ======================================================
# Problem 1 — Basic
# Create a set from given numbers and print it.
# ======================================================

numbers = set(map(int, input().split()))

print(numbers)


# ======================================================
# Problem 2 — Basic
# Check whether a value exists in the set.
# ======================================================

numbers = set(map(int, input().split()))
value = int(input())

print(value in numbers)


# ======================================================
# Problem 3 — Basic
# Add a value to the set and print it.
# ======================================================

numbers = set(map(int, input().split()))
value = int(input())

numbers.add(value)

print(numbers)


# ======================================================
# Problem 4 — Basic
# Remove a value from the set.
# ======================================================

numbers = set(map(int, input().split()))
value = int(input())

numbers.remove(value)

print(numbers)


# ======================================================
# Problem 5 — Basic
# Count the number of unique values.
# ======================================================

words = set(input().split())

print(len(words))


# ======================================================
# Problem 6 — Intermediate
# Print the union of two sets.
# ======================================================

A = set(map(int, input().split()))
B = set(map(int, input().split()))

print(A | B)


# ======================================================
# Problem 7 — Intermediate
# Print the intersection of two sets.
# ======================================================

A = set(map(int, input().split()))
B = set(map(int, input().split()))

print(A & B)


# ======================================================
# Problem 8 — Intermediate
# Print the difference of the first set minus the second.
# ======================================================

A = set(map(int, input().split()))
B = set(map(int, input().split()))

print(A - B)


# ======================================================
# Problem 9 — Intermediate
# Print the symmetric difference of two sets.
# ======================================================

A = set(map(int, input().split()))
B = set(map(int, input().split()))

print(A ^ B)


# ======================================================
# Problem 10 — Intermediate
# Remove multiple values using discard().
# ======================================================

numbers = set(map(int, input().split()))
values = set(map(int, input().split()))

for value in values:
    numbers.discard(value)

print(numbers)


# ======================================================
# Problem 11 — Hard
# Count the IDs that are present in both sets.
# ======================================================

group_a = set(map(int, input().split()))
group_b = set(map(int, input().split()))

common_Ids = group_a & group_b

print(len(common_Ids))

