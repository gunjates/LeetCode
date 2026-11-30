def stringCheck(name):
    for n in range(len(name) - 1):
        if (name[n] > name[n+1]):
            return False
    return True


if __name__ == '__main__':
    print(stringCheck('aaaabb'))