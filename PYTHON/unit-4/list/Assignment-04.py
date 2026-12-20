# ======================================================
# Level 1: Basic List Understanding
# ======================================================

# --------------------------------------------------------
# Q1. Richest Customer Wealth
# --------------------------------------------------------

n = int(input("Enter Number of Account : "))
accounts = []
max_wealth = 0

for i in range(1, n + 1):
    accounts += [list(map(int, input(f"Enter Amount for Account {i} = ").split(",")))]

for customer in accounts:
    total = sum(customer)

    if total > max_wealth:
        max_wealth = total

print("Maximum wealth =", max_wealth)


# --------------------------------------------------------
# Q2. Number of Good Pairs
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

good_pair = 0
n = len(nums)

for i in range(n):
    for j in range(i + 1, n):
        if nums[i] == nums[j]:
            good_pair += 1

print(good_pair)


# --------------------------------------------------------
# Q3. Contains Duplicate
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

seen = []
found_duplicate = False

for num in nums:
    if num in seen:
        found_duplicate = True
        break

    seen += [num]

print(found_duplicate)


# --------------------------------------------------------
# Q4. Maximum Number of Words Found in Sentences
# --------------------------------------------------------

sentences = []

while True:
    line = input("Enter a sentence (or press Enter to finish): ")

    if line == "":
        break

    sentences.append(line)

greatest_count = 0

for line in sentences:
    words = line.split()
    count = len(words)

    if count > greatest_count:
        greatest_count = count

print(greatest_count)


# --------------------------------------------------------
# Q5. Find the Largest Sum of Neighbouring Numbers
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

max_sum = nums[0]

for i in range(len(nums)):
    current_sum = 0

    for j in range(i, len(nums)):
        current_sum += nums[j]

        if current_sum > max_sum:
            max_sum = current_sum

print(max_sum)


# ======================================================
# Level 2: Indexing and Basic List Operations
# ======================================================

# --------------------------------------------------------
# Q6. Create a New List Using Index Values
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

ans = []

for i in range(len(nums)):
    target_index = nums[i]
    ans.append(nums[target_index])

print(ans)


# --------------------------------------------------------
# Q7. Concatenation of Array
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

ans = []

for num in nums:
    ans.append(num)

for num in nums:
    ans.append(num)

print(ans)


# --------------------------------------------------------
# Q8. Running Sum of 1D Array
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

ans = []
running_sum = 0

for i in range(len(nums)):
    running_sum += nums[i]
    ans.append(running_sum)

print(ans)


# --------------------------------------------------------
# Q9. Move Zeroes
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

ans = []
zero_count = 0

for num in nums:
    if num == 0:
        zero_count += 1
    else:
        ans.append(num)

for i in range(zero_count):
    ans.append(0)

print(ans)


# --------------------------------------------------------
# Q10. Remove Element
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

val = int(input("Enter Value to Remove = "))

ans = []

for num in nums:
    if num != val:
        ans.append(num)

print(ans)


# ======================================================
# Level 3: More List Logic and Comparison
# ======================================================

# --------------------------------------------------------
# Q11. Shuffle the Array
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

n = int(input("Enter n = "))

ans = []

for i in range(n):
    ans.append(nums[i])
    ans.append(nums[i + n])

print(ans)


# --------------------------------------------------------
# Q12. Kids With the Greatest Number of Candies
# --------------------------------------------------------

candies = []
candies += list(map(int, input("Enter Candies = ").split(",")))

extraCandies = int(input("Enter Extra Candies = "))

greatest = max(candies)
ans = []

for candy in candies:
    if candy + extraCandies >= greatest:
        ans.append(True)
    else:
        ans.append(False)

print(ans)


# --------------------------------------------------------
# Q13. Count Smaller Numbers
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

ans = []

for i in range(len(nums)):
    count = 0

    for j in range(len(nums)):
        if nums[j] < nums[i]:
            count += 1

    ans.append(count)

print(ans)


# --------------------------------------------------------
# Q14. Find Numbers with Even Number of Digits
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

count = 0

for num in nums:
    digits = len(str(num))

    if digits % 2 == 0:
        count += 1

print(count)


# --------------------------------------------------------
# Q15. Plus One
# --------------------------------------------------------

digits = []
digits += list(map(int, input("Enter Digits = ").split(",")))

for i in range(len(digits) - 1, -1, -1):

    if digits[i] < 9:
        digits[i] += 1
        break

    else:
        digits[i] = 0

else:
    digits.insert(0, 1)

print(digits)


# ======================================================
# Level 4: Slightly More Challenging
# ======================================================

# --------------------------------------------------------
# Q16. Remove Duplicates from Sorted Array
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

ans = []

for num in nums:
    if len(ans) == 0 or num != ans[-1]:
        ans.append(num)

print(ans)


# --------------------------------------------------------
# Q17. Merge Sorted Array
# --------------------------------------------------------

nums1 = []
nums1 += list(map(int, input("Enter Elements of nums1 = ").split(",")))

m = int(input("Enter m = "))

nums2 = []
nums2 += list(map(int, input("Enter Elements of nums2 = ").split(",")))

n = int(input("Enter n = "))

ans = []

for i in range(m):
    ans.append(nums1[i])

for num in nums2:
    ans.append(num)

ans.sort()

print(ans)


# --------------------------------------------------------
# Q18. Make Pairs and Get the Largest Total
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

nums.sort()

max_sum = 0

for i in range(0, len(nums), 2):
    max_sum += nums[i]

print(max_sum)


# --------------------------------------------------------
# Q19. Two Sum
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

target = int(input("Enter Target = "))

ans = []

for i in range(len(nums)):
    for j in range(i + 1, len(nums)):

        if nums[i] + nums[j] == target:
            ans.append(i)
            ans.append(j)
            break

    if len(ans) == 2:
        break

print(ans)


# --------------------------------------------------------
# Q20. Find the Balance Position
# --------------------------------------------------------

nums = []
nums += list(map(int, input("Enter Elements = ").split(",")))

pivot_index = -1

for i in range(len(nums)):
    left_sum = 0
    right_sum = 0

    for j in range(i):
        left_sum += nums[j]

    for j in range(i + 1, len(nums)):
        right_sum += nums[j]

    if left_sum == right_sum:
        pivot_index = i
        break

print(pivot_index)
