# Tuples in Python

# Problem 1 

my_tuple = (4, 7, 9)
print(my_tuple)

# Problem 2 

color = ("red", "blue", "green", "yellow")
print(color[0])
print(color[-1])

# Problem 3

number = (12, 5, 8, 20, 3)
print(len(number))

# Problem 4

fruits = ("apple", "mango", "pear")
fruit = input("Enter fruit : ")
print(fruit in fruits)

# Problem 5

num = (2, 4, 6, 8, 10, 12)
print(num[1:4])

# Problem 6

A = (1, 3, 5)
B = (2, 4)
result = A + B
print(result)

# Problem 7

tuple = ("ha", "ho")
times = int(input("Number of times : "))
result = tuple*times
print(result)

# Problem 8

numbers = tuple(map(int, input("Enter Tuple : ").split(",")))
target = int(input("Enter Target : "))

print(numbers.count(target))

# Problem 9

tuple = (14, 3, 9, 6)
print(min(tuple))
print(max(tuple))
print(sum(tuple))

# Problem 10

name = input("Enter Name : ")
age = int(input("Enter Age : "))
city = input("Enter City : ")

person = (name, age, city)
n, a, c = person

print(n)
print(a)
print(c)

# Problem 11

Num = (3, 6, 9, 12, 15)
a = list(Num)
a.reverse()
print(tuple(a))

# Problem 12

numbers = (10, 20, 30, 40, 50)
first, *middle, last = numbers
print(first)
print(middle)
print(last)

# Problem 13

numbers = (8, 4, 6, 4, 2)
value = int(input("Enter Targrt : "))

print(numbers.index(value))


# Problem 14

numbers = (5, 10, 15, 20)
new_numbers = numbers + (25,)

print(new_numbers)

# Problem 15

a = 7
b = 12

a, b = b, a

print(a)  
print(b)  
