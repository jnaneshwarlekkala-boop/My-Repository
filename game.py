import random

lowest_num=10
highest_num=1000
answer=random.randint(lowest_num,highest_num)
guesses=0
is_running=True

print("python number guessing game")
print(f"select a number between {lowest_num} and {highest_num}")
while is_running:
    guess=input("Enter your guess:")

    if guess.isdigit():
        guess=int(guess)
        guesses+=1
        if guess < lowest_num or guess > highest_num:
            print("That number is out of range")
            print(f"select a number between {lowest_num} and {highest_num}")
        elif guess < answer:
            print("Too low! try again!") 
        elif guess > answer:
            print("Too high! Try again!")
        else:
            print(f"CORRECT! The answer was {answer}")
            print(f"number of guesses {guesses}")
            is_running=False


    else:
        print("Invalid guess")
        print(f"please select a number between {lowest_num} and {highest_num}")

