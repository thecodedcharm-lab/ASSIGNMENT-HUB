# ======================================================
# List Assignment
# ======================================================

# --------------------------------------------------------
# Q1. First and Last Item
# --------------------------------------------------------

n = int(input())
nums = list(map(int, input().split()))

print("First:", nums[0])
print("Last:", nums[-1])


# --------------------------------------------------------
# Q2. Find an Item by Position
# --------------------------------------------------------

n = int(input())
colors = input().split()
position = int(input())

print(colors[position])


# --------------------------------------------------------
# Q3. Access from the End
# --------------------------------------------------------

n = int(input())
foods = input().split()

print(foods[-2])


# --------------------------------------------------------
# Q4. Update a List Item
# --------------------------------------------------------

n = int(input())
scores = list(map(int, input().split()))

position = int(input())
new_score = int(input())

scores[position] = new_score

print(scores)


# --------------------------------------------------------
# Q5. Get the First Three Items
# --------------------------------------------------------

n = int(input())
nums = list(map(int, input().split()))

print(nums[:3])


# --------------------------------------------------------
# Q6. Get Items from the Middle to the End
# --------------------------------------------------------

n = int(input())
letters = input().split()

print(letters[2:])


# --------------------------------------------------------
# Q7. Pick Every Second Number
# --------------------------------------------------------

n = int(input())
nums = list(map(int, input().split()))

print(nums[::2])


# --------------------------------------------------------
# Q8. Reverse a List with Slicing
# --------------------------------------------------------

n = int(input())
letters = input().split()

print(letters[::-1])


# --------------------------------------------------------
# Q9. Add a New Item
# --------------------------------------------------------

n = int(input())
nums = list(map(int, input().split()))

new_num = int(input())

nums.append(new_num)

print(nums)


# --------------------------------------------------------
# Q10. Add Several Items
# --------------------------------------------------------

n = int(input())
list1 = list(map(int, input().split()))

m = int(input())
list2 = list(map(int, input().split()))

list1.extend(list2)

print(list1)


# --------------------------------------------------------
# Q11. Count a Value
# --------------------------------------------------------

n = int(input())
nums = list(map(int, input().split()))

target = int(input())

print(nums.count(target))


# --------------------------------------------------------
# Q12. Sort Numbers
# --------------------------------------------------------

n = int(input())
nums = list(map(int, input().split()))

nums.sort()

print(nums)


# ======================================================
# Nested List / Matrix
# ======================================================

# --------------------------------------------------------
# Q13. Read a Nested List
# --------------------------------------------------------

rows, cols = map(int, input().split())

matrix = []

for i in range(rows):
    row = list(map(int, input().split()))
    matrix.append(row)

print(matrix[1][0])


# --------------------------------------------------------
# Q14. Sum Each Matrix Row
# --------------------------------------------------------

rows, cols = map(int, input().split())

matrix = []

for i in range(rows):
    row = list(map(int, input().split()))
    matrix.append(row)

for row in matrix:
    print(sum(row))


# --------------------------------------------------------
# Q15. Add Two Matrices
# --------------------------------------------------------

rows, cols = map(int, input().split())

matrix1 = []
matrix2 = []

for i in range(rows):
    row = list(map(int, input().split()))
    matrix1.append(row)

for i in range(rows):
    row = list(map(int, input().split()))
    matrix2.append(row)

ans = []

for i in range(rows):
    row = []

    for j in range(cols):
        total = matrix1[i][j] + matrix2[i][j]
        row.append(total)

    ans.append(row)

for row in ans:
    print(*row)
